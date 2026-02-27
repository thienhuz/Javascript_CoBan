console.log("video 55");
const Btn = document.getElementById("submitBtn");
const myInput = document.getElementById("name");
const myText = document.getElementById("text")
const lastText = document.getElementById("textlast")
const savedName = localStorage.getItem("todo");
if (savedName) {
    lastText.innerHTML = `<b>${savedName}</b>`
}
Btn.addEventListener("click", () => {
    console.log(myInput.value);
    const object = {
        name: myInput.value,
    }

    myText.innerHTML = `<b>${myInput.value}</b>`
    localStorage.setItem("todo", object);
    myText.style.color = "red"
})