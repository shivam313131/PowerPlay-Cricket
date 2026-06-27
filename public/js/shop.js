document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const productsContainer = document.getElementById('shop-products');
  const catFiltersContainer = document.getElementById('category-filters');
  const brandFiltersContainer = document.getElementById('brand-filters');
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  const priceSlider = document.getElementById('price-slider');
  const maxPriceLabel = document.getElementById('max-price');
  const minPriceLabel = document.getElementById('min-price');
  const ratingRadios = document.querySelectorAll('input[name="rating-filter"]');
  const mobileFilterBtn = document.getElementById('mobile-filter-btn');
  const sidebar = document.getElementById('sidebar');
  const resetBtn = document.getElementById('reset-filters');

  // URL Params
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category');

  // State
  let currentProducts = [...products];
  let selectedCategories = initialCategory ? [initialCategory] : [];
  let selectedBrands = [];
  let maxPrice = parseInt(priceSlider.value);
  let minRating = 0;
  let searchQuery = '';
  let sortBy = 'popular';

  // Initialize Filters
  const initFilters = () => {
    // Categories
    catFiltersContainer.innerHTML = categories.map(cat => `
      <label class="filter-option">
        <input type="checkbox" value="${cat.id}" class="cat-checkbox" ${selectedCategories.includes(cat.id) ? 'checked' : ''}>
        <span>${cat.name}</span>
      </label>
    `).join('');

    // Brands
    brandFiltersContainer.innerHTML = brands.map(brand => `
      <label class="filter-option">
        <input type="checkbox" value="${brand}" class="brand-checkbox">
        <span>${brand}</span>
      </label>
    `).join('');

    // Event Listeners for Filters
    document.querySelectorAll('.cat-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        if(e.target.checked) selectedCategories.push(e.target.value);
        else selectedCategories = selectedCategories.filter(id => id !== e.target.value);
        applyFilters();
      });
    });

    document.querySelectorAll('.brand-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        if(e.target.checked) selectedBrands.push(e.target.value);
        else selectedBrands = selectedBrands.filter(b => b !== e.target.value);
        applyFilters();
      });
    });

    priceSlider.addEventListener('input', (e) => {
      maxPrice = parseInt(e.target.value);
      maxPriceLabel.value = maxPrice;
      applyFilters();
    });

    ratingRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        minRating = e.target.value === 'all' ? 0 : parseFloat(e.target.value);
        applyFilters();
      });
    });

    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase();
      applyFilters();
    });

    sortSelect.addEventListener('change', (e) => {
      sortBy = e.target.value;
      applyFilters();
    });

    mobileFilterBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });

    resetBtn.addEventListener('click', () => {
      selectedCategories = [];
      selectedBrands = [];
      maxPrice = 30000;
      minRating = 0;
      searchQuery = '';
      sortBy = 'popular';
      
      priceSlider.value = maxPrice;
      maxPriceLabel.value = maxPrice;
      searchInput.value = '';
      sortSelect.value = 'popular';
      document.querySelector('input[name="rating-filter"][value="all"]').checked = true;
      
      document.querySelectorAll('.cat-checkbox').forEach(cb => cb.checked = false);
      document.querySelectorAll('.brand-checkbox').forEach(cb => cb.checked = false);
      
      // Update URL to remove query params
      window.history.pushState({}, document.title, window.location.pathname);
      
      applyFilters();
    });
  };

  const applyFilters = () => {
    currentProducts = products.filter(p => {
      const matchCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const matchPrice = p.price <= maxPrice;
      const matchRating = p.rating >= minRating;
      const matchSearch = p.name.toLowerCase().includes(searchQuery) || p.brand.toLowerCase().includes(searchQuery);
      
      return matchCategory && matchBrand && matchPrice && matchRating && matchSearch;
    });

    // Sort
    if (sortBy === 'price-low') {
      currentProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      currentProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      // Simulate newest (using ID loosely)
      currentProducts.sort((a, b) => b.id.localeCompare(a.id));
    } else {
      // Popular (rating * reviews)
      currentProducts.sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));
    }

    renderProducts();
  };

  const renderProducts = () => {
    if (currentProducts.length === 0) {
      productsContainer.innerHTML = `<div class="no-results">
        <h3>No products found</h3>
        <p>Try adjusting your filters or search query.</p>
      </div>`;
      return;
    }

    productsContainer.innerHTML = currentProducts.map(createProductCard).join('');
  };

  // Run
  initFilters();
  applyFilters();
});
