document.addEventListener('DOMContentLoaded', () => {
  const itemsContainer = document.getElementById('checkout-items');
  const totalsContainer = document.getElementById('checkout-totals');
  const form = document.getElementById('checkout-form');
  const modal = document.getElementById('success-modal');
  const orderIdSpan = document.getElementById('order-id');

  // Redirect if cart is empty
  if (cart.length === 0) {
    window.location.href = 'shop.html';
    return;
  }

  // Render Order Summary
  let subtotal = 0;
  
  itemsContainer.innerHTML = cart.map(item => {
    subtotal += item.price * item.quantity;
    return `
      <div class="summary-item">
        <div class="summary-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="summary-item-info">
          <div class="summary-item-title">${item.name}</div>
          <div class="summary-item-qty">Qty: ${item.quantity}</div>
        </div>
        <div class="summary-item-price">${formatCurrency(item.price * item.quantity)}</div>
      </div>
    `;
  }).join('');

  const shipping = subtotal > 999 ? 0 : 100;
  const total = subtotal + shipping; // Ignoring coupon for simplicity on checkout unless passed via state

  totalsContainer.innerHTML = `
    <div class="summary-row">
      <span>Subtotal</span>
      <span>${formatCurrency(subtotal)}</span>
    </div>
    <div class="summary-row">
      <span>Shipping</span>
      <span>${shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
    </div>
    <div class="summary-row total">
      <span>Total</span>
      <span>${formatCurrency(total)}</span>
    </div>
  `;

  // Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic Custom Validation (HTML5 handles most of it via `required` and `pattern`)
    const phone = document.getElementById('phone').value;
    const pincode = document.getElementById('pincode').value;

    let valid = true;

    if (!/^[0-9]{10}$/.test(phone)) {
      document.getElementById('phone').parentElement.classList.add('error');
      valid = false;
    } else {
      document.getElementById('phone').parentElement.classList.remove('error');
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
      document.getElementById('pincode').parentElement.classList.add('error');
      valid = false;
    } else {
      document.getElementById('pincode').parentElement.classList.remove('error');
    }

    if (valid) {
      // Simulate API call and success
      const randomOrderId = Math.floor(100000 + Math.random() * 900000);
      orderIdSpan.textContent = randomOrderId;
      
      // Clear Cart
      cart = [];
      saveState();

      // Show Modal
      modal.style.display = 'flex';
    }
  });
});
