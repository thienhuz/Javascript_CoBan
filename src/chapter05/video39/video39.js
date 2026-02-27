console.log("video 39");

const myClass = ["nam", "hung", "thien", "thang"]
console.log(myClass,);

// for (let i = 0; i < myClass.length; i++) {
//     console.log("i = ", i, "name=", myClass[i]);
// }

//for-each
myClass.forEach(function (value, index) {
    console.log("value=", value, "index=", index);
});

myClass.forEach((value, index) => {
    console.log("value=", value, "index=", index);
});