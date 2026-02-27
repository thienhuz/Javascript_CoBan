console.log("video 66");

fetch("http://localhost:8000/users")
    .then(data => data.json().then(d => console.log(d)))

//async await
const fetchData = async () => {
    const response = await fetch("http://localhost:8000/users");
    const data = await response.json();
    console.log(data);
}
fetchData();

