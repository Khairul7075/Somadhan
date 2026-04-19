from django.db import models
from bookings.models import BookingRequest


class PaymentTransaction(models.Model):
    booking = models.ForeignKey(BookingRequest, on_delete=models.SET_NULL, null=True, blank=True)
    razorpay_order_id = models.CharField(max_length=100, unique=True)
    razorpay_payment_id = models.CharField(max_length=100, null=True, blank=True)
    razorpay_signature = models.CharField(max_length=255, null=True, blank=True)
    amount = models.IntegerField()  # amount in paise
    currency = models.CharField(max_length=10, default='INR')
    status = models.CharField(max_length=50, default='created')
    method = models.CharField(max_length=50, null=True, blank=True)
    bank = models.CharField(max_length=50, null=True, blank=True)
    vpa = models.CharField(max_length=150, null=True, blank=True)
    card = models.JSONField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.razorpay_order_id} - {self.status}"
