function reverseString(str) {
    let characters = str.split("");
    let reversedString = "";

    for (let i = characters.length - 1; i >= 0; i--) {
        reversedString += characters[i];
    }

    console.log("Reversed String:", reversedString);
    return reversedString;
}

function isPalindrome(str) {
    let reversedString = reverseString(str);

    if (str === reversedString) {
        return true;
    } else {
        return false;
    }
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("welcome"));