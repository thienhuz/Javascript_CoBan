console.log("Video 72");

const fetchBlogs = async () => {
    const res = await fetch("http://localhost:8000/blogs");
    const data = await res.json();
    const tableBody = document.getElementById("users");
    if (data && data.length > 0) {
        data.forEach((element, index) => {
            tableBody.innerHTML += `
            <tr>
                <td>${element.id}</td>
                <td>${element.title}</td>
                <td>${element.author}</td>
                <td>${element.content}</td>
                <td><button class="delete-blog" data-id="${element.id}">Xoá</button></td>
            </tr> `
        });
    }
}
const addNewRow = (element) => {
    const tableBody = document.getElementById("users");
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
         <tr>
                <td>${element.id}</td>
                <td>${element.title}</td>
                <td>${element.author}</td>
                <td>${element.content}</td>
                <td><button class="delete-blog" data-id="${element.id}">Xoá</button></td>
            </tr>
 `;

    tableBody.appendChild(newRow);
}

const handleAdd = () => {
    const myName = document.getElementById("name");
    const myOther = document.getElementById("author");
    const myContent = document.getElementById("content");
    const btn = document.getElementById("Btn");

    btn.addEventListener("click", async () => {
        console.log(myName.value, myOther.value, myContent.value);
        //call api to cteate
        const rawResponse = await fetch('http://localhost:8000/blogs', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: myName.value,
                author: myOther.value,
                content: myContent.value
            })
        });
        const data = await rawResponse.json();
        addNewRow(data);
        console.log('Phan hoi tu server', data);
        window.location.href = "video72.html"
    })

}
const handleDelete = () => {
    const btns = document.querySelectorAll(".delete-blog");
    if (btns && btns.length > 0) {
        {
            btns.forEach((btn, f) => {
                btn.addEventListener("click", async () => {
                    const id = btn.getAttribute("data-id");
                    //delte api
                    const rawResponse = await fetch(`http://localhost:8000/blogs/${id}`, {
                        method: 'DeLETE',
                        headers: {
                            'Accept': 'application/json',
                            'Content-Type': 'application/json'
                        },
                    });
                    const data = await rawResponse.json();
                    const row = btn.closest("tr");
                    row.remove();
                })

            })
        }
    }
}

fetchBlogs().then(() => {
    ; handleDelete();
});
handleAdd();
