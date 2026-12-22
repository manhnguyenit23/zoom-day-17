const scores = {
    math: 8,
    physics: 6.5,
    chemistry: 9,
    english: 5,
}

//1
for (let subject in scores) {
    console.log(`${subject}: ${scores[subject]}`)
}
const values = Object.values(scores)

//2
const average = values.reduce((total, score) => {
    return total + score;
}, 0) / values.length;
console.log("Điểm trung bình:", average)

//3
const bestSubject = (scores) => {
    const subjects = Object.keys(scores);
    let maxScore = scores[subjects[0]];
    let subjectName = subjects[0];

    for (let subject of subjects) {
        if (scores[subject] > maxScore) {
            maxScore = scores[subject];
            subjectName = subject;
        }
    }

    return subjectName;
};

console.log(bestSubject(scores))
