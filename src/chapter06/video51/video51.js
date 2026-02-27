console.log("video 51");
const element = document.getElementById("myBtn");
const myText = document.getElementById("text");
const backme = document.getElementById("backBtn");
const clickHandler = () => {
    console.log("button clicked");
    myText.innerHTML = "Thien dep trai"
}
const backHandler = () => {
    console.log("button clicked");
    myText.innerHTML = "video 51"
}
element.addEventListener("click", clickHandler)
backme.addEventListener("click", backHandler)
console.log(element);