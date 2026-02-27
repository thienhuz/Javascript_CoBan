console.log("video 65");
const fetchData = async () => {
    const response = await fetch("http://localhost:8000/users");
    const data = await response.json();
    const tbody = document.getElementById("users")
    if (data && data.length > 0) {
        data.forEach((user, index) => {
            tbody.innerHTML += `<tr>
                            <td>${user.id}</td>
                            <td>${user.name}</td>
                            <td>${user.email}</td>
                        </tr>`;
        });
    }
}
fetchData();


