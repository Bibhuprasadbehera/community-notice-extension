// Background script (minimal for now)

browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'openPopup') {
    // Open the popup
    browser.action.openPopup();
  }
});
