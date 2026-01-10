let students = JSON.parse(localStorage.getItem("govStudents")) || [];
const tableBody = document.getElementById("tableBody");

function displayData() {
    tableBody.innerHTML = "";
    students.forEach((s, i) => {
        tableBody.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.college}</td>
            <td>${s.course}</td>
            <td>₹${s.amount}</td>
            <td>${s.phone}</td>
            <td>${s.studentId}</td>
            <td>
                <button onclick="editStudent(${i})">Edit</button>
                <button onclick="deleteStudent(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const student = {
        name: name.value,
        college: college.value,
        course: course.value,
        amount: amount.value,
        phone: phone.value,
        studentId: studentId.value
    };

    let indexVal = document.getElementById("index").value;

    if (indexVal === "") {
        students.push(student);
    } else {
        students[indexVal] = student;
    }

    localStorage.setItem("govStudents", JSON.stringify(students));
    this.reset();
    index.value = "";
    displayData();
});

function editStudent(i) {
    name.value = students[i].name;
    college.value = students[i].college;
    course.value = students[i].course;
    amount.value = students[i].amount;
    phone.value = students[i].phone;
    studentId.value = students[i].studentId;
    index.value = i;
}

function deleteStudent(i) {
    students.splice(i, 1);
    localStorage.setItem("govStudents", JSON.stringify(students));
    displayData();
}

displayData();
