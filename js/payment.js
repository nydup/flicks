// js/payment.js
window.__ACTIVE = 'movies';

document.addEventListener('DOMContentLoaded', async () => {
  // Load booking from storage
  const booking = JSON.parse(localStorage.getItem(LS_KEYS.BOOKING) || '{}');
  if (!booking || !booking.showtime_id) {
    alert('No booking found.');
    location.href = 'movies.html';
    return;
  }

  const movie = getMovies().find(m => m.id === booking.movieId) || {};
  const total = (booking.seats || []).reduce((s, x) => s + x.price, 0);

  // Fill summary
  byId('sumMovie').textContent = movie.title || '—';
  byId('sumSeats').textContent = (booking.seats || []).map(x => x.code).join(', ') || '—';
  byId('sumTotal').textContent = fmtAUD(total);

  // Handle form submit
  byId('payForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;

    const cardName   = byId('cardName').value.trim();
    const cardNumber = byId('cardNumber').value.replace(/\s+/g, '');
    const exp        = byId('exp').value.trim();
    const cvc        = byId('cvv').value.trim();
    const brand      = byId('cardBrand').value; // dropdown added in payment.html

    if (!cardName || !cardNumber || !exp || !cvc) {
      alert('Please fill all fields');
      return;
    }

    // Basic expiry split
    const [exp_month, exp_year] = exp.includes('/') 
      ? exp.split('/').map(x => x.trim()) 
      : [null, null];

    if (!exp_month || !exp_year) {
      alert('Expiry must be in MM/YY format');
      return;
    }

    // Payload for API
    const payload = {
      booking_id: booking.id,
      card_name: cardName,
      card_brand: brand,
      card_last4: cardNumber.slice(-4),
      exp_month: parseInt(exp_month, 10),
      exp_year: parseInt(exp_year, 10),
      cvc,
      amount: total
    };

    try {
      const res = await Payments.pay(payload);
      // Success: redirect to confirmation with booking id
      location.href = 'confirmation.html?booking_id=' + booking.id;
    } catch (err) {
      console.error(err);
      alert('Payment failed: ' + err.message);
    }
  });
});
