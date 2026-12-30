function lengthOfLastWord(s) {
    let trimmedString = s.trim();
    let words = trimmedString.split(/\s+/);
    let lastWord = words[words.length - 1];

    return lastWord.length;
}

let s = "   fly me   to   the moon  ";

console.log(lengthOfLastWord(s));