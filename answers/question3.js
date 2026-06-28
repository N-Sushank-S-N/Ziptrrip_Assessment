//Method 1: Using Set
function removeDuplicates1(arr) {
    return [...new Set(arr)];
}

const numbers = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];

console.log("----- Method 1 -----");
console.log(removeDuplicates1(numbers));

//Method 2: Using Filter
function removeDuplicates2(arr) {
    return arr.filter((value, index) => arr.indexOf(value) === index);
}

const numbers2 = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];

console.log("----- Method 2 -----");
console.log(removeDuplicates2(numbers2));

//Method 3: Using Reduce
function removeDuplicates3(arr) {
    let unique = [];

    for (let i = 0; i < arr.length; i++) {
        if (!unique.includes(arr[i])) {
            unique.push(arr[i]);
        }
    }

    return unique;
}

const numbers3 = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];

console.log("----- Method 3 -----");
console.log(removeDuplicates3(numbers3));

//Method 4: Using Recursion

function removeDuplicates4(arr) {
    return arr.reduce((unique, item) => {
        if (!unique.includes(item)) {
            unique.push(item);
        }
        return unique;
    }, []);
}

const numbers4 = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];

console.log("----- Method 4 -----");
console.log(removeDuplicates4(numbers4));
