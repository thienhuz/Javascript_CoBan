console.log("video 44");
const sv1 = {
    username: "hoidanit",
    score: 9.6,
}

const sv2 = {
    username: "Thien",
    score: 3,
}
const sv3 = {
    username: "blala",
    score: 5,
}

const sinhvien = [sv1, sv2, sv3]
console.log(sinhvien);

// sinhvien.forEach((value) => {
//     console.log(value.username)
// })
const person = {
    email: "hoidanit@gmail.com",
    address: "Hà Nội",
    phone: "0123456789",
}


// for (let key in person) {
//     console.log(key, person[key]);
// }
// for (let value of Object.values(person)) {
//     console.log(value);
// }
for (let [key, value] of Object.entries(person)) {
    console.log(key, value);
}