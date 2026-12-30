function isAnagram(str1, str2) {
    let string1 = str1.toLowerCase().replace(/\s/g, "");
    let string2 = str2.toLowerCase().replace(/\s/g, "");

    let sortedString1 = string1.split("").sort().join("");
    let sortedString2 = string2.split("").sort().join("");

    return sortedString1 === sortedString2;
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));