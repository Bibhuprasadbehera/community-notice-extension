// Popup script for login and adding comments

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const commentForm = document.getElementById('comment-form');
  const status = document.getElementById('status');

  // Check if user is logged in
  browser.storage.local.get(['user'], (result) => {
    if (result.user) {
      showCommentForm(result.user);
    } else {
      showLoginForm();
    }
  });

  function showLoginForm() {
    loginForm.style.display = 'block';
    commentForm.style.display = 'none';
  }

  function showCommentForm(user) {
    loginForm.style.display = 'none';
    commentForm.style.display = 'block';
    status.textContent = `Logged in as ${user.username}`;
  }

  // Login
  document.getElementById('login-btn').addEventListener('click', () => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        browser.storage.local.set({ user: data.user });
        showCommentForm(data.user);
      } else {
        status.textContent = 'Login failed';
      }
    });
  });

  // Register
  document.getElementById('register-btn').addEventListener('click', () => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    fetch('http://localhost:3000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        status.textContent = 'Registered successfully. Please login.';
      } else {
        status.textContent = 'Registration failed';
      }
    });
  });

  // Submit comment
  document.getElementById('submit-comment').addEventListener('click', () => {
    browser.storage.local.get(['user'], (result) => {
      if (result.user) {
        const commentText = document.getElementById('comment-text').value;
        browser.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          const url = tabs[0].url;
          fetch('http://localhost:3000/comment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: result.user.username, text: commentText, url })
          })
          .then(response => response.json())
          .then(data => {
            if (data.success) {
              status.textContent = 'Comment added';
              document.getElementById('comment-text').value = '';
              // Reload comments in content script
              browser.tabs.sendMessage(tabs[0].id, { action: 'reloadComments' });
            } else {
              status.textContent = 'Failed to add comment';
            }
          });
        });
      }
    });
  });

  // Logout
  document.getElementById('logout-btn').addEventListener('click', () => {
    browser.storage.local.remove(['user']);
    showLoginForm();
    status.textContent = 'Logged out';
  });
});
