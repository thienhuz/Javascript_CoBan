console.log("lab03");

const product1 = {
    name: "Iphone 14",
    price: 2000,
    inStock: true
}
const product2 = {
    name: "T-shirt",
    price: 200,
    inStock: true
}
const product3 = {
    name: "Apple watch",
    price: 250,
    inStock: false
}
const product4 = {
    name: "Laptop",
    price: 3000,
    inStock: true
}
const product5 = {
    name: "PC",
    price: 4000,
    inStock: true
}

const products = [product1, product2, product3, product4, product5];
console.log(products[0]);
console.log("Thay đổi giá sản phẩm thứ hai thành 150 và in ra danh sách tất cả sản phẩm")
const products2 = [product1, {
    name: product2.name,
    price: 150,
    inStock: product2.inStock
}, product3, product4, product5];
products2.forEach((value, index) => {
    console.log("index=", index + 1, "value=", value);
});

console.log("Thêm một sản phẩm mới vào cuối mảng");
const product6 = {
    name: "Ipad",
    price: 1200,
}
products.push(product6);
console.log(products);
console.log("Xoá sản phẩm cuối mảng");
products.pop();
console.log(products);

products.forEach((value, index) => {
    console.log("Tên sản phẩm: ", value.name)
});
const priceList = products.map((value) => {
    return value.price;
})
console.log("Danh sách giá sản phẩm: ", priceList);

const inStockList = products.filter((value) => {
    if (value.inStock === true) {
        return value;
    }
})
console.log("Danh sách sản phẩm còn hàng: ", inStockList);

for (let key in product1) {
    console.log(key, product1[key]);
}



