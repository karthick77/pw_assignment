// 1. Global variable
let browser = "Chrome";

// 2. Function that accepts a callback
function checkBrowserVersion(callback) {
  setTimeout(function() {
    callback(browser);
  }, 2000);
}

// 3. Callback function
function logBrowserVersion(browserName) {
  console.log(browserName);
}

// 4. Call checkBrowserVersion with the callback
checkBrowserVersion(logBrowserVersion);