let students = [];

function attach(student) {
    students.push(student);
}

function detach(student) {
    let newStudents = [];

    for (let i of students) {
        if (i != student) {
            newStudents.push(i);
        }
    }

    students = newStudents;
}

function notify(message) {
    for (let i of students) {
        console.log(i + " received: " + message);
    }
}

attach("Alice");
attach("Bob");

notify("Tomorrow is a Holiday");

attach("Charlie");

detach("Bob");

notify("Mid Semester Exam on Monday");
notify("Annual Cultural Fest on Friday");