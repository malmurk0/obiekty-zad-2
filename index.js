const student = {
    firstName: "Szymon",
    lastName: "Kaplon",
    studentId: 4040,
    grades: {
        matematyka: 3,
        fizyka: 1,
        programowanie: 3
    },
    showInfo: function() {
        console.log(student.firstName + " " + student.lastName);
    },
    averageGrade: function() {
        console.log("Obliczam średnią");
    }
};

student.showInfo();
student.averageGrade();