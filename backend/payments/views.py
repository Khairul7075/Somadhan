import time
import razorpay
from django.conf import settings
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from .models import PaymentTransaction
from bookings.models import BookingRequest
from razorpay.errors import SignatureVerificationError


@api_view(['POST'])
@permission_classes([AllowAny])
def create_order(request):
    """Create a Razorpay order and record a PaymentTransaction.
    Expects JSON: { "amount": <rupees>, "booking_id": <id> }
    """
    booking_id = request.data.get('booking_id')
    rupees = request.data.get('amount')

    # If a booking_id is provided, prefer the booking's amount
    booking = None
    if booking_id:
        booking = BookingRequest.objects.filter(id=booking_id).first()
        if booking:
            rupees = float(booking.amount)

    try:
        rupees = float(rupees)
    except Exception:
        return Response({'error': 'invalid amount'}, status=status.HTTP_400_BAD_REQUEST)

    if rupees <= 0:
        return Response({'error': 'amount must be > 0'}, status=status.HTTP_400_BAD_REQUEST)

    paise = int(rupees * 100)

    client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
    receipt = f"receipt_{booking_id or 'none'}_{int(time.time())}"
    order = client.order.create(dict(amount=paise, currency='INR', receipt=receipt, payment_capture='1'))

    tx = PaymentTransaction.objects.create(
        booking=booking,
        razorpay_order_id=order['id'],
        amount=paise,
        currency='INR',
        status='created',
    )

    return Response({'order': order, 'key': settings.RAZORPAY_KEY_ID})


@api_view(['POST'])
@permission_classes([AllowAny])
def webhook(request):
    # Use Razorpay SDK to verify webhook signature and record extra details
    signature = request.META.get('HTTP_X_RAZORPAY_SIGNATURE')
    body = request.body
    secret = settings.RAZORPAY_WEBHOOK_SECRET

    if not signature or not secret:
        return Response(status=status.HTTP_400_BAD_REQUEST)

    client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))

    try:
        client.utility.verify_webhook_signature(body, signature, secret)
    except SignatureVerificationError:
        return Response({'detail': 'invalid signature'}, status=status.HTTP_400_BAD_REQUEST)

    payload = request.data
    event = payload.get('event')

    if event == 'payment.captured' or event == 'payment.authorized':
        payment = payload.get('payload', {}).get('payment', {}).get('entity', {})
        order_id = payment.get('order_id')
        tx = PaymentTransaction.objects.filter(razorpay_order_id=order_id).first()
        if tx:
            tx.razorpay_payment_id = payment.get('id')
            tx.razorpay_signature = signature
            tx.status = payment.get('status')
            tx.method = payment.get('method')
            tx.bank = payment.get('bank')
            tx.vpa = payment.get('vpa')
            tx.card = payment.get('card') or {}
            tx.save()

            # mark booking as paid if captured
            if tx.booking and payment.get('status') == 'captured':
                tx.booking.paid = True
                tx.booking.save()

    return Response({'status': 'ok'})


@api_view(['POST'])
@permission_classes([AllowAny])
def verify_payment(request):
    """Verify a payment on-demand. Expects JSON: { payment_id, order_id }
    Returns payment status and updates transaction + booking accordingly.
    """
    payment_id = request.data.get('payment_id')
    order_id = request.data.get('order_id')

    if not payment_id and not order_id:
        return Response({'error': 'provide payment_id or order_id'}, status=status.HTTP_400_BAD_REQUEST)

    client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))

    # find transaction
    tx = None
    if order_id:
        tx = PaymentTransaction.objects.filter(razorpay_order_id=order_id).first()
        if tx and not payment_id:
            payment_id = tx.razorpay_payment_id

    if not tx and payment_id:
        tx = PaymentTransaction.objects.filter(razorpay_payment_id=payment_id).first()

    try:
        payment = client.payment.fetch(payment_id) if payment_id else None
    except Exception as e:
        return Response({'error': 'failed to fetch payment', 'detail': str(e)}, status=status.HTTP_400_BAD_REQUEST)

    status_str = payment.get('status') if payment else 'unknown'

    if tx:
        tx.razorpay_payment_id = payment.get('id')
        tx.status = status_str
        tx.method = payment.get('method')
        tx.bank = payment.get('bank')
        tx.vpa = payment.get('vpa')
        tx.card = payment.get('card') or {}
        tx.save()

        if tx.booking and status_str == 'captured':
            tx.booking.paid = True
            tx.booking.save()

    return Response({'status': status_str, 'payment': payment})
