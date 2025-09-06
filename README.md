# Community Notice Extension

This browser extension allows users to add and view community comments on any webpage.

## Features
- Sidebar displaying comments for the current page
- User login/registration
- One comment per user per page
- Backend server for storing comments

## Setup

### Backend
1. Install Node.js
2. Run `npm install`
3. Run `npm start` to start the server on port 3000

### Extension
1. Open Firefox
2. Go to `about:debugging`
3. Click "This Firefox" > "Load Temporary Add-on"
4. Select the `manifest.json` file from this directory
5. The extension is now loaded

## Usage
- Visit any webpage
- Click the extension icon to open popup
- Register/Login
- Add a comment
- Comments appear in the sidebar on the right

## Notes
- For production, replace in-memory storage with a database
- Add proper authentication (e.g., JWT)
- Create icons for the extension
- For Chrome, adjust manifest and APIs accordingly

## Files
- `manifest.json`: Extension manifest
- `content.js`: Injects sidebar
- `content.css`: Styles for sidebar
- `popup.html`: Popup UI
- `popup.js`: Popup logic
- `background.js`: Background script
- `server.js`: Backend server
- `package.json`: Backend dependencies
