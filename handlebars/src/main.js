import './style.css';

import Handlebars from 'handlebars';

import { products } from './data.js';
import templateSource from './template.hbs?raw';

const productsList = document.querySelector('#products-list');
const productForm = document.querySelector('#product-form');

let currentProducts = [...products];

const template = Handlebars.compile(templateSource);

function renderProducts() {
  productsList.innerHTML = template({
    products: currentProducts,
  });
}

renderProducts();

productForm.addEventListener('submit', event => {
  event.preventDefault();

  const name = document.querySelector('#name').value;
  const price = document.querySelector('#price').value;
  const description = document.querySelector('#description').value;

  const newProduct = {
    id: Date.now(),
    name,
    price,
    description,
  };

  currentProducts.push(newProduct);

  renderProducts();

  productForm.reset();
});

productsList.addEventListener('click', event => {
  if (!event.target.classList.contains('delete-btn')) {
    return;
  }

  const productItem = event.target.closest('.product-item');
  const productId = Number(productItem.dataset.id);

  currentProducts = currentProducts.filter(
    product => product.id !== productId
  );

  renderProducts();
});r