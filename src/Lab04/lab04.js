console.log("lab04")

const Btn = document.getElementById("Btnlogin");
const myName = document.getElementById("username");
const myPass = document.getElementById("passw");

Btn.addEventListener("click", () => {
    const username = myName.value;
    const password = myPass.value;
    if (username === "hoidanit@gmail.com" && password === "123456") {
        alert("Đăng nhập thành công");
        myName.style.borderColor = "unset"
        myPass.style.borderColor = "unset"
        window.location.href = "welcome.html";
    }
    else {
        myName.style.borderColor = "red"
        myPass.style.borderColor = "red"
        alert("Đăng nhập thất bại");
    }
    console.log(myName.value, myPass.value);
})