let names = "Quý, Nam, Lan, Hùng, Nam"
let students = names.split(",");
console.log(students);
students.reverse();
console.log(students);

if (students.includes("Lan")) {
    console.log("Lan tồn tại trong mảng");
} else {
    console.log("Lan Không tồn tại trong mảng");
}

let indexNam = students.indexOf("Nam");
console.log("vị trí của nam trong mảng là:", indexNam);