console.log("video 63");


const response = fetch("http://localhost:8000/users")

response.then(data =>
    data.json().then(d =>
        console.log(d))
);

console.log(d)