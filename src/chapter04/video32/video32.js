console.log('video 32');


const vc = 10;
const sum = (a, b, c) => {
    console.log("run before return");
    if (typeof a !== 'number') {
        console.log("a must be a number");
        return vc;
    }
    return a + b + c;
    console.log("run after return");
}
console.log("kq=", sum(10, 4, 5));