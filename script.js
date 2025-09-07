const startBtn = document.getElementById('start-btn');
const landing = document.getElementById('landing');
const mainContent = document.getElementById('main-content');

startBtn.addEventListener('click', () => {
  landing.style.display = 'none';
  mainContent.style.display = 'block';
});
