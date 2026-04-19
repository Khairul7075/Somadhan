import React from 'react';
import axios from 'axios';

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function PaymentButton({ amount = null, bookingId = null, onSuccess }) {
  const handlePay = async () => {
    const ok = await loadRazorpayScript();
    if (!ok) return alert('Failed to load payment SDK');

    try {
      // If bookingId is provided, backend will use booking.amount. Otherwise pass amount directly.
      const payload = bookingId ? { booking_id: bookingId } : { amount };
      const res = await axios.post('/api/payments/create-order/', payload);

      const { order, key } = res.data;

      const options = {
        key,
        amount: order.amount,
        currency: order.currency,
        name: 'Somadhan',
        description: 'Service booking',
        order_id: order.id,
        handler: async function (response) {
          try {
            // verify payment on server
            await axios.post('/api/payments/verify-payment/', {
              payment_id: response.razorpay_payment_id,
              order_id: response.razorpay_order_id,
            });
          } catch (e) {
            console.error('verify failed', e);
          }
          onSuccess && onSuccess(response);
          alert('Payment successful');
        },
        modal: {
          ondismiss: function () {},
        },
        prefill: {},
        theme: { color: '#3399cc' },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert('Payment initialization failed');
    }
  };

  return (
    <button className="btn btn-success" onClick={handlePay}>
      Pay
    </button>
  );
}
