let count = 0;
const countBtn = document.getElementById('countBtn');
const themeBtn = document.getElementById('themeBtn');
const card = document.querySelector('.card');

countBtn.addEventListener('click', () => {
  count += 1;
  countBtn.textContent = 'Clicks: ' + count;
  console.log('Button clicked! Total:', count);
});

themeBtn.addEventListener('click', () => {
  const active = card.classList.toggle('accent');
  console.log('Accent border:', active ? 'ON' : 'OFF');
});