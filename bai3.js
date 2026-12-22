const students = [
    { name: "An", score: 8 },
    { name: "Bình", score: 5.5 },
    { name: "Chi", score: 9 },
    { name: "Dũng", score: 4 },
];

const printAll = (students) => {
    students.forEach((student) => {
        console.log(`${student.name} - ${student.score} điểm`);
    });
};

const getPassed = (students) => {
    return students.filter((student) => student.score >= 5);
};

const findByName = (students, name) => {
    return students.find((student) => student.name === name) || null;
};

printAll(students)
console.log("Sinh viên đạt:", getPassed(students))
console.log("Tìm sinh viên:", findByName(students, "Chi"))
console.log("Không tìm thấy:", findByName(students, "Minh"))
