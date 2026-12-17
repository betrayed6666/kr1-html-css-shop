const dialog = document.querySelector('#order-dialog');
const form = document.querySelector('#order-form');
const product = document.querySelector('#order-product');
const nameField = document.querySelector('#order-name');
const successMessage = document.querySelector('#success-message');
const closeButton = dialog?.querySelector('.order-dialog__close');

if (!dialog) {
  const productNumber = new URLSearchParams(location.search).get('product');
  if (/^[1-3]$/.test(productNumber ?? '')) {
    product.selectedIndex = Number(productNumber);
  }
}

function validateName() {
  const value = nameField.value;
  nameField.setCustomValidity(value && value.trim().length < 2
    ? 'Введите не менее двух символов без учёта пробелов по краям.'
    : '');
}

for (const button of document.querySelectorAll('[data-product]')) {
  button.addEventListener('click', () => {
    form.reset();
    validateName();
    for (const field of form.querySelectorAll('[aria-invalid]')) {
      field.removeAttribute('aria-invalid');
    }
    product.value = button.dataset.product;
    form.hidden = false;
    successMessage.hidden = true;
    dialog.showModal();
    nameField.focus();
  });
}

closeButton?.addEventListener('click', () => dialog.close());

form.addEventListener('invalid', (event) => {
  event.target.setAttribute('aria-invalid', 'true');
}, true);

form.addEventListener('input', (event) => {
  validateName();
  if (event.target.validity.valid) {
    event.target.removeAttribute('aria-invalid');
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  validateName();
  if (!form.reportValidity()) return;

  form.reset();
  form.hidden = true;
  successMessage.hidden = false;
  (closeButton ?? successMessage).focus();
});
