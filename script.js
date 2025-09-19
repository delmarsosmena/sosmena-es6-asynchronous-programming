class Student {
    constructor(id, name, age, course) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.course = course;
    }

    introduce() {
        return `Hi, my name is ${this.name}, I am ${this.age} years old, and I am enrolled in ${this.course}.`;
    }
}

class Instructor {
    constructor(id, name, subject) {
        this.id = id;
        this.name = name;
        this.subject = subject;
    }

    teach() {
        return `I am ${this.name} and I teach ${this.subject}.`;
    }
}

function fetchDataWithPromises() {
    fetch('data/students.json')
        .then(res => res.json())
        .then(data => {
            console.log("=== Using Promises ===");
            console.log(data);
            logMethods(data);
        })
        .catch(err => console.error(err));
}

async function fetchDataWithAsync() {
    try {
        const res = await fetch('data/students.json');
        const data = await res.json();
        console.log("=== Using Async/Await ===");
        console.log(data);
        logMethods(data);
        return data;
    } catch (error) {
        console.error(error);
    }
}

function logMethods(data) {
    const students = data.students.slice(0, 3).map(s => new Student(s.id, s.name, s.age, s.course));
    const instructors = data.instructors.slice(0, 2).map(i => new Instructor(i.id, i.name, i.subject));

    console.log("Student Introductions:");
    students.forEach(s => console.log(s.introduce()));

    console.log("Instructor Teachings:");
    instructors.forEach(i => console.log(i.teach()));
}

async function displayData() {
    const data = await fetchDataWithAsync();
    const output = document.getElementById('output');

    const studentsDiv = document.createElement('div');
    studentsDiv.innerHTML = "<h2>Students:</h2>";
    data.students.forEach(s => {
        const div = document.createElement('div');
        div.textContent = `- ${s.name} (${s.age}) - ${s.course}` + (s.age > 21 ? ' *' : '');
        if (s.age > 21) div.classList.add('bold');
        studentsDiv.appendChild(div);
    });
    output.appendChild(studentsDiv);

    const coursesDiv = document.createElement('div');
    coursesDiv.innerHTML = "<h2>Courses:</h2>";
    data.courses.forEach(c => {
        const div = document.createElement('div');
        div.textContent = `- ${c.title}: ${c.description}`;
        coursesDiv.appendChild(div);
    });
    output.appendChild(coursesDiv);

    const instructorsDiv = document.createElement('div');
    instructorsDiv.innerHTML = "<h2>Instructors:</h2>";
    data.instructors.forEach(i => {
        const courseTaught = data.courses.find(c => c.title === i.subject);
        const div = document.createElement('div');
        div.textContent = `- ${i.name} → Taught: ${courseTaught ? courseTaught.title : 'N/A'}`;
        instructorsDiv.appendChild(div);
    });
    output.appendChild(instructorsDiv);
}

fetchDataWithPromises();
displayData();
            