
const fullName = "Thien";
let birthYear = 2004;
const isStudent = true;
const today = new Date();
const currentYear = today.getFullYear();
const age = currentYear - birthYear;

console.log("Tên: ", fullName);
console.log(today, typeof today)
console.log(currentYear, typeof currentYear)
console.log("Tuổi: ", age);
console.log("Sinh viên: ", isStudent)
console.log(`
Tên: ${fullName}
Tuổi: ${age}
Sinh viên: ${isStudent}
    `)