
console.log("test js file");

const fetchData = async () => {
    const res = await fetch("http://localhost:8000/users");
    const data = await res.json();
    const them = document.getElementById("users");
    if (data && data.length > 0) {
        data.forEach(element => {
            them.innerHTML += `<tr>
            <td>${element.id}</td>
            <td>${element.name}</td>
            <td>${element.email}</td>
        </tr>`;
        });
    }
}
fetchData();