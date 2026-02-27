console.log("video 62");

// console.log("1");

// //async 
// setTimeout(() => {
//     console.log("2");
// }, 5000)
// console.log("3");

const myPromise = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("2 with pomise");
            resolve("hoi dan it");
        }, 2000)
    })
}
// const test = myPromise();
// console.log(test)
console.log("=========================")
console.log("1")
myPromise().then(data => {
    console.log(data);
})
