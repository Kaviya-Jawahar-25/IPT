// Function A
function a() {
    console.log("This is Function A");
}
// Function B
function b() {
    console.log("This is Function B");
}

// Function C
function c() {
    console.log("This is Function C");
}

// Addition Function
function add(num1, num2,num3) {
    return num1 + num2 +num3;
}

// Function Calls
a();
b();
c();

const result = add(10, 20, 30);
console.log(`Addition Result: ${result}`);