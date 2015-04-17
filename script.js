// 1. Mobile Menu Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
  });
}

// 2. Saved Night Mode Theme
const themeBtn = document.getElementById('theme-btn');
const currentTheme = localStorage.getItem('gracepoint-theme');

if (currentTheme === 'night') {
  document.body.classList.add('night-mode');
  if (themeBtn) themeBtn.textContent = '☀️ Day Mode';
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('night-mode');
    const isNight = document.body.classList.contains('night-mode');
    localStorage.setItem('gracepoint-theme', isNight ? 'night' : 'day');
    themeBtn.textContent = isNight ? '☀️ Day Mode' : '🌙 Night Mode';
  });
}

// 3. Prayer & Visit Form Validation (index.html)
const fellowshipForm = document.getElementById('fellowship-form');
const statusMsg = document.getElementById('status-msg');

if (fellowshipForm) {
  fellowshipForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('member-name').value.trim();
    const phone = document.getElementById('member-phone').value.trim();
    const message = document.getElementById('message-box').value.trim();

    if (!fullName || !phone || !message) {
      statusMsg.style.color = '#dc2626';
      statusMsg.textContent = 'Please complete your name, phone number, and message.';
      return;
    }

    if (phone.length < 10) {
      statusMsg.style.color = '#dc2626';
      statusMsg.textContent = 'Please enter a valid 10-digit phone number.';
      return;
    }

    statusMsg.style.color = '#0f766e';
    statusMsg.textContent = `God bless you, ${fullName}! Your message has been received by the GracePoint team.`;
    fellowshipForm.reset();
  });
}

// 4. Category Filter Buttons (ministries.html)
const filterButtons = document.querySelectorAll('.filter-btn');
const directoryItems = document.querySelectorAll('.directory-item');

if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selected = btn.getAttribute('data-category');
      directoryItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        item.style.display = (selected === 'all' || itemCategory === selected) ? 'flex' : 'none';
      });
    });
  });
}
