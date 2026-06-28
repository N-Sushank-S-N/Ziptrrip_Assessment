function reverseString1(str) {
    return str.split("").reverse().join("");
}

console.log("----- Method 1 -----");
console.log(reverseString1("Bhaskara"));

//Method 2 - For Loop
function reverseString2(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

console.log("----- Method 2 -----");
console.log(reverseString2("Bhaskara"));

//Method3 - Recursion

function reverseString3(str) {
    if (str === "") {
        return "";
    }

    return reverseString3(str.substr(1)) + str.charAt(0);
}

console.log("----- Method 3 -----");
console.log(reverseString3("Bhaskara"));

//Method 4 - Using  Reduce

function reverseString4(str) {
    return str
        .split("")
        .reduce((rev, char) => char + rev, "");
}

console.log("----- Method 4 -----");
console.log(reverseString4("Bhaskara"));
