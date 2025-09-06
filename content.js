// Content script to inject sidebar for comments

function createSidebar() {
  const sidebar = document.createElement('div');
  sidebar.id = 'community-sidebar';
  sidebar.innerHTML = `
    <div id="sidebar-header">
      <h3>Community Comments</h3>
      <button id="close-sidebar">×</button>
    </div>
    <div id="comments-list"></div>
    <button id="add-comment-btn">Add Comment</button>
  `;
  document.body.appendChild(sidebar);

  // Style the sidebar
  sidebar.style.position = 'fixed';
  sidebar.style.top = '0';
  sidebar.style.right = '0';
  sidebar.style.width = '300px';
  sidebar.style.height = '100%';
  sidebar.style.backgroundColor = '#f4f4f4';
  sidebar.style.borderLeft = '1px solid #ccc';
  sidebar.style.zIndex = '10000';
  sidebar.style.padding = '10px';
  sidebar.style.boxSizing = 'border-box';

  // Close button
  document.getElementById('close-sidebar').addEventListener('click', () => {
    sidebar.style.display = 'none';
  });

  // Add comment button
  document.getElementById('add-comment-btn').addEventListener('click', () => {
    // Open popup or handle add comment
    browser.runtime.sendMessage({ action: 'openPopup' });
  });

  loadComments();
}

function loadComments() {
  const url = window.location.href;
  // Fetch comments from backend
  fetch('http://localhost:3000/comments?url=' + encodeURIComponent(url))
    .then(response => response.json())
    .then(data => {
      const commentsList = document.getElementById('comments-list');
      commentsList.innerHTML = '';
      data.comments.forEach(comment => {
        const commentDiv = document.createElement('div');
        commentDiv.innerHTML = `<p><strong>${comment.user}:</strong> ${comment.text}</p>`;
        commentsList.appendChild(commentDiv);
      });
    })
    .catch(err => console.error('Error loading comments:', err));
}

// Inject sidebar on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createSidebar);
} else {
  createSidebar();
}

// Listen for messages from popup
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'reloadComments') {
    loadComments();
  }
});
