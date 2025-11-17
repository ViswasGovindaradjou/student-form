let selectedRow = null;

document.addEventListener("DOMContentLoaded", loadData);

document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const regno = document.getElementById("regno").value;
    const course = document.getElementById("course").value;

    if (selectedRow == null) {
        addStudent(name, regno, course);
    } else {
        updateStudent(name, regno, course);
    }

    saveData(); // Save after any change
    resetForm();
});

function addStudent(name, regno, course) {
    const table = document.getElementById("studentTable").getElementsByTagName("tbody")[0];
    const newRow = table.insertRow();

    newRow.insertCell(0).innerHTML = name;
    newRow.insertCell(1).innerHTML = regno;
    newRow.insertCell(2).innerHTML = course;
    newRow.insertCell(3).innerHTML = `
        <button class="edit-btn" onclick="editStudent(this)">Edit</button>
        <button class="delete-btn" onclick="deleteStudent(this)">Delete</button>
    `;
}

function editStudent(td) {
    selectedRow = td.parentElement.parentElement;
    document.getElementById("name").value = selectedRow.cells[0].innerHTML;
    document.getElementById("regno").value = selectedRow.cells[1].innerHTML;
    document.getElementById("course").value = selectedRow.cells[2].innerHTML;
    document.getElementById("submitBtn").textContent = "Update Student";
}

function updateStudent(name, regno, course) {
    selectedRow.cells[0].innerHTML = name;
    selectedRow.cells[1].innerHTML = regno;
    selectedRow.cells[2].innerHTML = course;
    selectedRow = null;
    document.getElementById("submitBtn").textContent = "Add Student";
}

function deleteStudent(td) {
    if (confirm("Are you sure you want to delete?")) {
        td.parentElement.parentElement.remove();
        saveData(); // Save after deleting
    }
}

function resetForm() {
    document.getElementById("name").value = "";
    document.getElementById("regno").value = "";
    document.getElementById("course").value = "";
}



function saveData() {
    const table = document.getElementById("studentTable").getElementsByTagName("tbody")[0];
    let students = [];

    for (let i = 0; i < table.rows.length; i++) {
        const row = table.rows[i];
        students.push({
            name: row.cells[0].innerHTML,
            regno: row.cells[1].innerHTML,
            course: row.cells[2].innerHTML
        });
    }

    localStorage.setItem("students", JSON.stringify(students));
}

function loadData() {
    const data = localStorage.getItem("students");
    if (!data) return;

    const students = JSON.parse(data);
    students.forEach(student => {
        addStudent(student.name, student.regno, student.course);
    });
}
