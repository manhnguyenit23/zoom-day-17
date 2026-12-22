const student = {
    name: "Nguyễn Đức Mạnh",
    age: 18,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Hà Nội"
    }
}

console.log("Tên:", student.name)
console.log("Thành phố:", student.address.city)

student.email = "manh18@gmail.com";

student.age += 1;

delete student.skills;

console.log(student)
