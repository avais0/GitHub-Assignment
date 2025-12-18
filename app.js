console.log("Hello Students")


const DuplicatesNumbers = [1, 2, 2, 3, 4, 4, 5];
const uniqueNumbers = new Set(DuplicatesNumbers);
console.log(uniqueNumbers); // Output: Set {1, 2, 3, 4, 5}

const letters = new Set(["a", "b", "c"]);
answer = letters.has("d");
console.log(answer); // Output: false