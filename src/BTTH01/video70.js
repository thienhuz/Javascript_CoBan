console.log("Hello world");
const myBtn = document.getElementById("Btn");
const myName = document.getElementById("name");

function getRandom(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

if (myBtn) {
    myBtn.addEventListener("click", () => {

        const myTodo = {
            id: getRandom(1, 1000),
            name: myName.value,
        }
        const saveName = localStorage.getItem("todo");
        if (saveName) {
            const parseName = JSON.parse(saveName);
            parseName.push(myTodo);
            localStorage.setItem("todo", JSON.stringify(parseName));
        }

        else {
            localStorage.setItem("todo", JSON.stringify([myTodo]));
        }
        window.location.href = "video70.html"

    });
}

const getTodo = () => {
    const saveName = localStorage.getItem("todo");
    if (saveName) {
        const todoList = JSON.parse(saveName);
        console.log(todoList);
        const tableBody = document.getElementById("users");
        if (todoList && todoList.length > 0) {
            todoList.forEach(tbody => {
                tableBody.innerHTML += `
                <tr>
                    <td>${tbody.id}</td>
                    <td>${tbody.name}</td>
                    <td><button data-id=${tbody.id} class="btn-delete">Xoá</button></td>
                </tr> `

            }
            )
        }
    }

}
getTodo();
const btnDelete = document.querySelectorAll(".btn-delete");
if (btnDelete) {
    {
        btnDelete.forEach((data, value) => {
            data.addEventListener("click", () => {
                const id = data.getAttribute("data-id");
                removeTodo(id);
            })
        })
    }
}

const removeTodo = (id) => {
    const saveName = localStorage.getItem("todo");
    console.log(saveName);
    if (saveName) {
        const todoList = JSON.parse(saveName);
        const netTodo = todoList.filter((data) => data.id + "" !== id)
        localStorage.setItem("todo", JSON.stringify(netTodo));
        window.location.reload();
    }
}
