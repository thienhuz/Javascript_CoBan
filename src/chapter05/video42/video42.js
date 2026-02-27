console.log("video 42");
//key: value
const sv1 = {
    score: 10,
    name: "Hữu Thiện",
    address:
    {
        city: "Huế",
        country: "Việt Nam"
    }
}
const sv2 = {
    score: 4,
    name: "hoidanit",
    address:
    {
        city: "Hà Nội",
        country: "Việt Nam"
    }
}
const sinhvien = [sv1, sv2];
console.log(sinhvien);
for (let i = 0; i < sinhvien.length; i++) {
    console.log(sinhvien[i].name);
}