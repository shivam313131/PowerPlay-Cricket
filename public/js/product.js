document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('product-container');
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  const product = products.find(p => p.id === productId);

  if (!product) {
    container.innerHTML = `
      <div style="text-align: center; padding: var(--spacing-xxl);">
        <h2>Product not found</h2>
        <a href="shop.html" class="btn btn-primary" style="margin-top: 20px;">Return to Shop</a>
      </div>
    `;
    return;
  }

  const isWishlisted = wishlist.includes(product.id);

  // Render Product HTML
  container.innerHTML = `
    <div class="product-details-container animate-fade-up">
      <!-- Gallery -->
      <div class="product-gallery">
        <div class="main-image">
          ${product.discount ? `<div class="product-badge" style="font-size:16px; padding:8px 12px; top:20px; left:20px;">${product.discount}% OFF</div>` : ''}
          <img src="${product.image}" alt="${product.name}">
        </div>
      </div>

      <!-- Info -->
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <h1 class="product-title">${product.name}</h1>
        
        <div class="product-rating">
          <i class="fas fa-star"></i>
          <span style="color:var(--text-primary); font-weight:600;">${product.rating}</span>
          <span style="color:var(--text-secondary);">(${product.reviews} Reviews)</span>
          <span style="color:var(--text-secondary); margin: 0 10px;">|</span>
          <span style="color: ${product.stock > 0 ? 'var(--accent-primary)' : '#ff4757'}; font-weight:600;">
            ${product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <div class="product-price-large">
          <span class="current">${formatCurrency(product.price)}</span>
          ${product.originalPrice ? `<span class="original">${formatCurrency(product.originalPrice)}</span>` : ''}
        </div>

        <p class="product-description">${product.description}</p>

        <div class="product-meta">
          <div class="meta-item">
            <span class="meta-label">SKU</span>
            <span class="meta-value">${product.sku}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Weight</span>
            <span class="meta-value">${product.weight}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Material</span>
            <span class="meta-value">${product.material}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Suitable For</span>
            <span class="meta-value">${product.suitableFor}</span>
          </div>
        </div>

        <h3 style="margin-bottom: 12px; font-family: var(--font-heading);">Specifications</h3>
        <ul class="specifications-list">
          ${product.specifications.map(spec => `<li>${spec}</li>`).join('')}
        </ul>

        <div class="product-actions">
          <div class="qty-input">
            <button class="qty-btn" id="qty-minus"><i class="fas fa-minus"></i></button>
            <input type="number" id="qty-value" value="1" min="1" max="${product.stock}" readonly>
            <button class="qty-btn" id="qty-plus"><i class="fas fa-plus"></i></button>
          </div>
          <button class="btn btn-primary add-btn" id="add-to-cart-btn" ${product.stock === 0 ? 'disabled' : ''}>
            ${product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
          <button class="wishlist-large-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${product.id}')" data-id="${product.id}">
            <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  // Quantity Logic
  const qtyInput = document.getElementById('qty-value');
  const btnMinus = document.getElementById('qty-minus');
  const btnPlus = document.getElementById('qty-plus');
  const btnAddCart = document.getElementById('add-to-cart-btn');

  btnMinus.addEventListener('click', () => {
    let val = parseInt(qtyInput.value);
    if (val > 1) qtyInput.value = val - 1;
  });

  btnPlus.addEventListener('click', () => {
    let val = parseInt(qtyInput.value);
    if (val < product.stock) qtyInput.value = val + 1;
  });

  btnAddCart.addEventListener('click', () => {
    addToCart(product.id, parseInt(qtyInput.value));
    btnAddCart.innerHTML = 'Added!';
    setTimeout(() => {
      btnAddCart.innerHTML = 'Add to Cart';
    }, 2000);
  });
});
