console.log("video 52");

const myBtnElement = document.getElementById("myBtn");
const myTextElement = document.getElementById("myText");
const backBtnElement = document.getElementById("backBtn");
console.log(myBtnElement);

myBtnElement.addEventListener("click", () => {
    console.log("button clicked");
    myTextElement.innerHTML = "<strong>Chào bạn,</strong> <em>học lập trình với hoidanit!</em>";
})
backBtnElement.addEventListener("click", () => {
    console.log("button clicked");
    myTextElement.innerText = "video 52"
})
