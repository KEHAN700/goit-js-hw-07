const input_name = document.querySelector('#name-input');
const output_name = document.querySelector('#name-output');

input_name.addEventListener('input', event => {
  output_name.textContent = event.currentTarget.value.trim();
  if (output_name.textContent === '') {
    output_name.textContent = 'Anonymous';
  }
});
