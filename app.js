// STRING OPERATIONS

let text = prompt("Enter a sentence:");


// Trimmed

console.log("Trimmed:");
console.log(text.trim());


// Uppercase

console.log("Uppercase:");
console.log(text.toUpperCase());


// Lowercase

console.log("Lowercase:");
console.log(text.toLowerCase());


// Capitalize Every First Word

let words = text.trim().split(" ");

let capitalText = "";

for (let i = 0; i < words.length; i++) {

    let firstLetter = words[i].charAt(0).toUpperCase();

    let remainingLetters = words[i].slice(1).toLowerCase();

    capitalText = capitalText + firstLetter + remainingLetters + " ";

}

console.log("Capitalize Every Word:");
console.log(capitalText.trim());


// Character Count

console.log("Character Count:");
console.log(text.length);


// Word Count

let wordCount = text.trim().split(" ").length;

console.log("Word Count:");
console.log(wordCount);