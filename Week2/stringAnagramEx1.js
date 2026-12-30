function lengthOfLastWord(s) {
    let words = s.split(" ");
    let lastWord = words[words.length - 1];

    return lastWord.length;
}

let s = "Hello World";

console.log(lengthOfLastWord(s));