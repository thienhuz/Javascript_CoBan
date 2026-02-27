console.log("video 65");

const greeting = (name, callback) => {
    console.log("xin chao: ", name);
    callback();
}

const hello = () => {
    console.log("learn collback");
}
const hi = () => {
    console.log("say hi");
}
greeting("Thien", hello);
greeting("bla bla", hi);