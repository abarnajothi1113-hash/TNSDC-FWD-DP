document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!username || !password) {
    alert('❌ Please fill in all fields!');
    return;
  }

  // Simulated login success
  document.getElementById('loginForm').reset();
  const msg = document.getElementById('loginMessage');
  msg.classList.remove('hidden');

  setTimeout(() => {
    msg.classList.add('hidden');
  }, 3000);
});
