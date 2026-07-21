const products = [
  {
    id: 'book-set',
    name: 'Devotional Book Set',
    category: 'Devotional Books',
    price: 1299,
    description: 'Dharmic texts and prayer guides for daily worship and meditation.',
    image: 'https://images.unsplash.com/photo-1513438208854-5a9a9538071c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'rudraksha-mala',
    name: 'Rudraksha Mala',
    category: 'Rudraksha Malas',
    price: 1799,
    description: '108-bead rudraksha mala for chanting, protection, and devotion.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'rudraksha-single',
    name: 'Rudraksha Beads',
    category: 'Rudrakshas',
    price: 799,
    description: 'Authentic rudraksha beads to add to your own mala or sacred set.',
    image: 'https://images.unsplash.com/photo-1574064935881-11f3048a7d1d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'spatika-linga',
    name: 'Spatika Lingam',
    category: 'Spatika Lingas',
    price: 2499,
    description: 'A hand-polished crystal lingam for purity, energy, and worship.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'salagrama-set',
    name: 'Salagrama Shila',
    category: 'Salagramas',
    price: 2199,
    description: 'Sacred salagrama stone for daily puja and ritual worship at home.',
    image: 'https://images.unsplash.com/photo-1516910817561-1b1c37f8f863?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'thulasi-mala',
    name: 'Thulasi Mala',
    category: 'Thulasi Malas',
    price: 599,
    description: 'Traditional tulsi mala for chanting and devotional grace.',
    image: 'https://images.unsplash.com/photo-1521521686561-8b857c2697b7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'gemstone-set',
    name: 'Gemstone Harmony Set',
    category: 'Gemstones',
    price: 1349,
    description: 'Curated crystals and gemstones for balance, protection, and chanting.',
    image: 'https://images.unsplash.com/photo-1527639466509-1970b519b6d9?auto=format&fit=crop&w=800&q=80',
  },
];

const state = {
  cart: [],
  filter: '',
};

const productGrid = document.querySelector('#productGrid');
const searchInput = document.querySelector('#searchInput');
const cartCount = document.querySelector('#cartCount');
const cartItems = document.querySelector('#cartItems');
const cartTotal = document.querySelector('#cartTotal');
const openCartBtn = document.querySelector('#openCartBtn');
const closeCartBtn = document.querySelector('#closeCartBtn');
const cartPanel = document.querySelector('#cartPanel');
const checkoutBtn = document.querySelector('#checkoutBtn');

function formatPrice(value) {
  return `₹${value.toLocaleString('en-IN')}`;
}

function renderProducts() {
  const search = state.filter.trim().toLowerCase();
  const filtered = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search)
    );
  });

  productGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" />
        <div class="product-card-content">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-meta">
            <span class="product-price">${formatPrice(product.price)}</span>
            <button class="add-to-cart" data-id="${product.id}">Add</button>
          </div>
        </div>
      </article>
    `,
    )
    .join('');

  document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', () => addToCart(button.dataset.id));
  });
}

function updateCartDisplay() {
  cartCount.textContent = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartItems.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <small>${item.category}</small>
          <p>Qty: ${item.quantity} × ${formatPrice(item.price)}</p>
        </div>
        <div>
          <button class="remove-btn" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `,
    )
    .join('');

  document.querySelectorAll('.remove-btn').forEach((button) => {
    button.addEventListener('click', () => removeFromCart(button.dataset.id));
  });

  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = formatPrice(total);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  updateCartDisplay();
  openCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  updateCartDisplay();
}

function openCart() {
  cartPanel.classList.add('open');
}

function closeCart() {
  cartPanel.classList.remove('open');
}

searchInput.addEventListener('input', (event) => {
  state.filter = event.target.value;
  renderProducts();
});

openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
checkoutBtn.addEventListener('click', () => {
  if (state.cart.length === 0) {
    alert('Your cart is empty. Add a product to continue.');
    return;
  }
  alert('Thank you for your interest! Please contact support@sresta.shop to complete your order.');
});

renderProducts();
updateCartDisplay();
