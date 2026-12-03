// Create Student Class

class Student {

    #first;
    #second;
    #third;
    #attendance;

    constructor(name, first, second, third, attendance) {

        if (name.trim() === "") {
            throw new Error("يجب كتابة اسم الطالب");
        }

        this.name = name;

        this.first = first;
        this.second = second;
        this.third = third;
        this.attendance = attendance;

    }

    set first(value) {

        if (value.trim() === "" || isNaN(value) || value < 0 || value > 100) {
            throw new Error("درجة المادة الأولى غير صحيحة");
        }

        this.#first = Number(value);

    }

    set second(value) {

        if (value.trim() === "" || isNaN(value) || value < 0 || value > 100) {
            throw new Error("درجة المادة الثانية غير صحيحة");
        }

        this.#second = Number(value);

    }

    set third(value) {

        if (value.trim() === "" || isNaN(value) || value < 0 || value > 100) {
            throw new Error("درجة المادة الثالثة غير صحيحة");
        }

        this.#third = Number(value);

    }

    set attendance(value) {

        if (value.trim() === "" || isNaN(value) || value < 0 || value > 100) {
            throw new Error("نسبة الحضور غير صحيحة");
        }

        this.#attendance = Number(value);

    }

    get average() {

        return (this.#first + this.#second + this.#third) / 3;

    }

}


// Save Students

let students = [];


// Get Elements

let nameInput = document.getElementById("name");

let firstInput = document.getElementById("firstGrade");
let secondInput = document.getElementById("secondGrade");
let thirdInput = document.getElementById("thirdGrade");

let attendanceInput = document.getElementById("studentAttendance");

let saveButton = document.getElementById("saveStudent");
let mercyButton = document.getElementById("startMercy");

let errorMessage = document.getElementById("errorMessage");
let studentList = document.getElementById("studentList");
let finalReport = document.getElementById("finalReport");


// Add New Student

saveButton.onclick = function () {

    try {

        let newStudent = new Student(
            nameInput.value,
            firstInput.value,
            secondInput.value,
            thirdInput.value,
            attendanceInput.value
        );

        students.push(newStudent);

        errorMessage.classList.add("d-none");

        studentList.innerHTML = "";

        students.forEach(function (student, index) {

            let card = document.createElement("div");

            card.className = "student-card";

            card.textContent =
                (index + 1) + " - " +
                student.name +
                " | المتوسط: " +
                student.average.toFixed(2);

            studentList.appendChild(card);

        });

        // Empty Inputs

        nameInput.value = "";
        firstInput.value = "";
        secondInput.value = "";
        thirdInput.value = "";
        attendanceInput.value = "";

    }

    catch (error) {

        errorMessage.textContent = error.message;

        errorMessage.classList.remove("d-none");

    }

};


// Mercy Committee

mercyButton.onclick = function () {

    // Find students with averages between 40 and 49

    let studentsInMercy = students.filter(function (student) {

        return student.average >= 40 && student.average <= 49;

    });


    // Add 5 marks to each average

    let updatedStudents = studentsInMercy.map(function (student) {

        return {
            name: student.name,
            average: student.average + 5
        };

    });


    // Find total of new averages

    let totalAverage = updatedStudents.reduce(function (total, student) {

        return total + student.average;

    }, 0);


    // Find general average

    let finalAverage = 0;

    if (updatedStudents.length > 0) {

        finalAverage = totalAverage / updatedStudents.length;

    }


    // Show Final Report

    if (updatedStudents.length === 0) {

        finalReport.innerHTML = `
            <p>لا يوجد طلاب متعثرون.</p>
            <p>عدد الطلاب: 0</p>
            <p>المتوسط العام: 0</p>
        `;

        return;

    }


    let studentNames = "";

    updatedStudents.forEach(function (student) {

        let item = `
            <li>
                ${student.name} - ${student.average.toFixed(2)}
            </li>
        `;

        studentNames += item;

    });


    finalReport.innerHTML = `
        <h6>النتيجة النهائية للجنة الرأفة</h6>

        <p>
            عدد الطلاب المتعثرين:
            ${updatedStudents.length}
        </p>

        <p>أسماء الطلاب ومتوسطاتهم بعد الرأفة:</p>

        <ul>
            ${studentNames}
        </ul>

        <p>
            المتوسط العام بعد الرأفة:
            ${finalAverage.toFixed(2)}
        </p>
    `;

};
