let student = {
    name : "Dev",
    age : 20,
    listSubject: [
        {
            subjectName: "Math",
            score: 8
        },
        {
            subjectName: "English",
            score: 7.5
        },
        {
            subjectName: "Physics",
            score: 6
        },
        {
            subjectName: "Literature",
            score: 8
        }
    ]
};
function getStudentSummary(student){
    //B1:Lấy các thông tin cần thiết (Destructuring)
    let {name, age, listSubject} = student;
    //B2:Tìm điểm trung bình và lưu lại kết quả
    let averageScore = listSubject.reduce((acc, value) => acc + value.score, 0) / listSubject.length;
    let rank = averageScore >= 8.5 ? "Học sinh giỏi" :
     averageScore >= 7 ? "Học sinh khá" :
      averageScore >= 5 ? "Học sinh trung bình" :
       "Học sinh yếu";
    //B3:Sắp xếp mảng các môn học theo điểm'
    listSubject.sort((a, b) => a.score-b.score);
    //B4:In ra kết quả
    console.log(`
        ${name} is ${age} years old
        Average Score: ${averageScore.toFixed(2)}
        Rank: ${rank},
        Best Subject: ${listSubject[0].subjectName} (${listSubject[0].score}),
        Worst Subject: ${listSubject[listSubject.length - 1].subjectName} (${listSubject[listSubject.length - 1].score})`
    );
};
getStudentSummary(student);