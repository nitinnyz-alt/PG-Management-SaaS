const form = document.getElementById('loginForm');
const message = document.getElementById('loginMessage');
const submit = document.getElementById('loginSubmit');
if (new URLSearchParams(location.search).has('setup')) {
  message.textContent = 'Your account needs administrator setup before the dashboard is available.';
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  message.textContent = '';
  submit.disabled = true;
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: document.getElementById('loginEmail').value, password: document.getElementById('loginPassword').value })
    });
    const result = await response.json();
    document.getElementById('loginPassword').value = '';
    if (!response.ok) throw new Error(result.message || 'Could not sign in.');
    if (!result.user.storageReady) throw new Error('Your account needs administrator setup before the dashboard is available.');
    location.replace('/');
  } catch (error) {
    message.textContent = error.message || 'Could not sign in.';
  } finally { submit.disabled = false; }
});
