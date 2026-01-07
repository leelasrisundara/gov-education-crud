let students = JSON.parse(localStorage.getItem("students")) || [];
const tableBody = document.getElementById("tableBody");

function showData() {
    tableBody.innerHTML = "";
    students.forEach((s, i) => {
        tableBody.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.course}</td>
            <td>${s.amount}</td>
            <td>
                <button onclick="editData(${i})">Edit</button>
                <button onclick="deleteData(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

document.getElementById("studentForm").addEventListener("submit", e => {
    e.preventDefault();

    let index = document.getElementById("index").value;
    let data = {
        name: name.value,
        course: course.value,
        amount: amount.value
    };

    if (index === "") students.push(data);
    else students[index] = data;

    localStorage.setItem("students", JSON.stringify(students));
    e.target.reset();
    index.value = "";
    showData();
});

function editData(i) {
    name.value = students[i].name;
    course.value = students[i].course;
    amount.value = students[i].amount;
    index.value = i;
}

function deleteData(i) {
    students.splice(i, 1);
    localStorage.setItem("students", JSON.stringify(students));
    showData();
}

showData();
