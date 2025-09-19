// Amazon-like page interactivity
const products = [
  {
    title: "Echo Dot (4th Gen)",
    price: "$49.99",
    image: "https://images-na.ssl-images-amazon.com/images/I/61IxWv3ecpL._AC_SL1000_.jpg",
    rating: 4.5,
    prime: true
  },
  {
    title: "Fire TV Stick 4K",
    price: "$39.99",
    image: "https://images-na.ssl-images-amazon.com/images/I/51CgKGfMelL._AC_SL1000_.jpg",
    rating: 4.7,
    prime: true
  },
  {
    title: "Kindle Paperwhite",
    price: "$129.99",
    image: "https://images-na.ssl-images-amazon.com/images/I/61M1p5PpQPL._AC_SL1000_.jpg",
    rating: 4.8,
    prime: true
  },
  {
    title: "Amazon Basics Mouse",
    price: "$14.99",
    image: "https://images-na.ssl-images-amazon.com/images/I/61LtuGzXeaL._AC_SL1500_.jpg",
    rating: 4.2,
    prime: false
  },
  {
    title: "Instant Pot Duo",
    price: "$89.99",
    image: "https://images-na.ssl-images-amazon.com/images/I/81i6cH2FQ-L._AC_SL1500_.jpg",
    rating: 4.6,
    prime: true
  },
  {
    title: "Samsung Galaxy M14",
    price: "$199.99",
    image: "https://images-na.ssl-images-amazon.com/images/I/81ZSn2rk9WL._AC_SL1500_.jpg",
    rating: 4.3,
    prime: true
  },
  {
    title: "Apple AirPods Pro",
    price: "$249.99",
    image: "https://images-na.ssl-images-amazon.com/images/I/71zny7BTRlL._AC_SL1500_.jpg",
    rating: 4.9,
    prime: true
  }
];

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

function renderProducts(list = products) {
  const grid = document.querySelector('.product-grid');
  grid.innerHTML = '';
  list.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      ${p.prime ? '<span class="prime-badge">Prime</span>' : ''}
      <div class="product-title">${p.title}</div>
      <div class="product-rating">${getStars(p.rating)} (${p.rating})</div>
      <div class="product-price">${p.price}</div>
      <button class="add-to-cart" data-index="${i}">Add to Cart</button>
    `;
    grid.appendChild(div);
  });
}

function handleCart(e) {
  if (e.target.classList.contains('add-to-cart')) {
    const idx = e.target.getAttribute('data-index');
    e.target.textContent = 'Added!';
    setTimeout(() => {
      e.target.textContent = 'Add to Cart';
    }, 1200);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  document.querySelector('.product-grid').addEventListener('click', handleCart);
  document.querySelector('.search-bar button').addEventListener('click', () => {
    const val = document.querySelector('.search-bar input').value.toLowerCase();
    const cat = document.querySelector('.search-category').value;
    let filtered = products.filter(p => p.title.toLowerCase().includes(val));
    if (cat !== 'All') {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(cat.toLowerCase()));
    }
    renderProducts(filtered);
  });
});

function renderProducts() {
  const grid = document.querySelector('.product-grid');
  grid.innerHTML = '';
  products.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <div class="product-title">${p.title}</div>
      <div class="product-price">${p.price}</div>
      <button class="add-to-cart" data-index="${i}">Add to Cart</button>
    `;
    grid.appendChild(div);
  });
}

function handleCart(e) {
  if (e.target.classList.contains('add-to-cart')) {
    const idx = e.target.getAttribute('data-index');
    alert(`Added to cart: ${products[idx].title}`);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  document.querySelector('.product-grid').addEventListener('click', handleCart);
  document.querySelector('.search-bar button').addEventListener('click', () => {
    const val = document.querySelector('.search-bar input').value.toLowerCase();
    const filtered = products.filter(p => p.title.toLowerCase().includes(val));
    const grid = document.querySelector('.product-grid');
    grid.innerHTML = '';
    filtered.forEach((p, i) => {
      const div = document.createElement('div');
      div.className = 'product';
      div.innerHTML = `
        <img src="${p.image}" alt="${p.title}">
        <div class="product-title">${p.title}</div>
        <div class="product-price">${p.price}</div>
        <button class="add-to-cart" data-index="${i}">Add to Cart</button>
      `;
      grid.appendChild(div);
    });
  });
});
