// ========================
// Method 1 - For Loops
// ========================
function printPatternFor(n) {
    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = i; j >= 1; j--) {
            row += j;
        }

        console.log(row);
    }
}

console.log("----- Method 1 -----");
printPatternFor(5);


// ========================
// Method 2 - While Loops
function printPatternWhile(n) {
    let i = 1;

    while (i <= n) {
        let row = "";
        let j = i;

        while (j >= 1) {
            row += j;
            j--;
        }

        console.log(row);
        i++;
    }
}

console.log("----- Method 2 -----");
printPatternWhile(5);


// ========================
// Method 3 - Recursion
function printRow(num) {
    if (num === 0) return "";
    return num + printRow(num - 1);
}

function printPatternRecursive(n, current = 1) {
    if (current > n) return;

    console.log(printRow(current));
    printPatternRecursive(n, current + 1);
}

console.log("----- Method 3 -----");
printPatternRecursive(5);