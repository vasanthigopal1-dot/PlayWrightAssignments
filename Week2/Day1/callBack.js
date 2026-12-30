//  Declare a global variable
let browser = "Chrome";

// Create a function that accepts a callback
function checkBrowserVersion(callback) {
    setTimeout(function () {
        callback(browser);
    }, 2000);
}

// Create a callback function
function displayBrowserVersion(browserVersion) {
    console.log("Browser version using callback: " + browserVersion);
}

// Call the function
checkBrowserVersion(displayBrowserVersion);