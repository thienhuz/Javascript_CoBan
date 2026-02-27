console.log("video 53");

const myBtnElement = document.getElementById("myBtn");
const myTextElement = document.getElementById("myText");
const backBtnElement = document.getElementById("backBtn");
console.log(myBtnElement);
console.log(myTextElement);
console.log(backBtnElement);

const colorFont = () => {
    console.log("button clicked");
    myTextElement.style.color = "red";
    myTextElement.style.backgroundColor = "green";
    myTextElement.classList.add("hoidanit", "eric");
}
const backFont = () => {
    console.log("button clicked");
    myTextElement.style.color = "black"
    myTextElement.style.backgroundColor = "unset"
    myTextElement.classList.remove("hoidanit", "eric");
}
myBtnElement.addEventListener("click", colorFont)
backBtnElement.addEventListener("click", backFont);