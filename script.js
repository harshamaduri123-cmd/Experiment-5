
// (a) Array of Objects Creation

const enrollments = [
    {
        studentName: "Partha",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priyanka",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Sankeerth",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "harsha",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "saradhi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];


// Get HTML Elements

const departmentSelect = document.getElementById("department");
const courseSelect = document.getElementById("course");


// (b) Array Methods Implementation

function displayDashboard() {

    const selectedDepartment = departmentSelect.value;
    const selectedCourse = courseSelect.value;

    // filter() - Filter students by department

    const filteredStudents = enrollments.filter(student => {
        return selectedDepartment === "All" ||
               student.department === selectedDepartment;
    });


    // map() - Get enrolled student names in selected course

    const courseNames = filteredStudents
        .filter(student =>
            student.courseName === selectedCourse &&
            student.status === "Enrolled"
        )
        .map(student => student.studentName);


    // reduce() - Count enrolled students in selected course

    const totalEnrolled = filteredStudents.reduce((count, student) => {
        if (
            student.courseName === selectedCourse &&
            student.status === "Enrolled"
        ) {
            return count + 1;
        }
        return count;
    }, 0);


    // Display Student Records

    let table = `
        <table>
            <tr>
                <th>Name</th>
                <th>Roll Number</th>
                <th>Course</th>
                <th>Department</th>
                <th>Status</th>
            </tr>
    `;

    filteredStudents.forEach(student => {
        table += `
            <tr>
                <td>${student.studentName}</td>
                <td>${student.rollNumber}</td>
                <td>${student.courseName}</td>
                <td>${student.department}</td>
                <td>${student.status}</td>
            </tr>
        `;
    });

    table += "</table>";

    document.getElementById("studentRecords").innerHTML = table;


    // Display Student Names

    const names = filteredStudents.map(student => student.studentName);

    document.getElementById("studentNames").textContent =
        names.length ? names.join(", ") : "No students found";


    // Display Course Details

    document.getElementById("courseStudents").textContent =
        selectedCourse + " Students: " +
        (courseNames.length ? courseNames.join(", ") : "None");

    document.getElementById("courseTotal").textContent =
        "Total Enrolled in " + selectedCourse + ": " + totalEnrolled;


    // Display Statistics

    document.getElementById("totalStudents").textContent =
        filteredStudents.length;

    document.getElementById("enrolledCount").textContent =
        filteredStudents.filter(student =>
            student.status === "Enrolled"
        ).length;

    document.getElementById("courseCount").textContent =
        totalEnrolled;
}


// (c) Dynamic Output Display

departmentSelect.addEventListener("change", displayDashboard);

courseSelect.addEventListener("change", displayDashboard);


// Initial Display

displayDashboard();
