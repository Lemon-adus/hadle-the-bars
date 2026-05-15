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
});

const bookmarkTemplate = Handlebars.compile(`
  {{#each bookmarks}}
    <li data-id="{{id}}">
      <a href="{{url}}" target="_blank">
        {{url}}
      </a>

      <div class="buttons">
        <button class="edit">
          Edit
        </button>

        <button class="delete">
          x
        </button>
      </div>
    </li>
  {{/each}}
`);

const bookmarkInput = document.querySelector('#bookmarkInput');
const addBookmarkBtn = document.querySelector('#addBookmarkBtn');
const bookmarkList = document.querySelector('#bookmarkList');

const usernameInput = document.querySelector('#username');
const passwordInput = document.querySelector('#password');
const saveBtn = document.querySelector('#saveBtn');

let bookmarks = JSON.parse(
  localStorage.getItem('bookmarks')
) || [];

function saveBookmarks() {
  localStorage.setItem(
    'bookmarks',
    JSON.stringify(bookmarks)
  );
}

function renderBookmarks() {
  bookmarkList.innerHTML = bookmarkTemplate({
    bookmarks,
  });
}

addBookmarkBtn.addEventListener('click', () => {
  const url = bookmarkInput.value.trim();

  if (!url) return;

  bookmarks.push({
    id: Date.now(),
    url,
  });

  saveBookmarks();
  renderBookmarks();

  bookmarkInput.value = '';
});

bookmarkList.addEventListener('click', event => {
  const li = event.target.closest('li');

  if (!li) return;

  const id = Number(li.dataset.id);

  if (event.target.classList.contains('delete')) {
    bookmarks = bookmarks.filter(
      bookmark => bookmark.id !== id
    );

    saveBookmarks();
    renderBookmarks();
  }

  if (event.target.classList.contains('edit')) {
    const bookmark = bookmarks.find(
      item => item.id === id
    );

    const newUrl = prompt(
      'Редагувати URL',
      bookmark.url
    );

    if (!newUrl) return;

    bookmark.url = newUrl;

    saveBookmarks();
    renderBookmarks();
  }
});

function loadFormData() {
  const savedData = JSON.parse(
    localStorage.getItem('formData')
  );

  if (!savedData) return;

  usernameInput.value = savedData.username || '';
  passwordInput.value = savedData.password || '';
}

saveBtn.addEventListener('click', () => {
  const formData = {
    username: usernameInput.value,
    password: passwordInput.value,
  };

  localStorage.setItem(
    'formData',
    JSON.stringify(formData)
  );

  alert('Дані збережено');
});

renderBookmarks();
loadFormData();