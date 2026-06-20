const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

async function loadStudents() {
    const res = await fetch("/students");
    const data = await res.json();

    studentList.innerHTML = "";

    data.forEach(s => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${s.name}</td>
            <td>${s.rollNo}</td>
            <td>${s.course}</td>
            <td>${s.year}</td>
            <td><button onclick="deleteStudent('${s._id}')">Delete</button></td>
        `;

        studentList.appendChild(row);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        rollNo: document.getElementById("rollNo").value,
        course: document.getElementById("course").value,
        year: document.getElementById("year").value
    };

    await fetch("/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    });

    form.reset();
    loadStudents();
});

async function deleteStudent(id) {
    await fetch(`/students/${id}`, { method: "DELETE" });
    loadStudents();
}

loadStudents();