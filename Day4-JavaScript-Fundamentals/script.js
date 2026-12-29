/*# **JavaScript Fundamentals – Practical Task**

**Task: Develop a Student Information Management Application using JavaScript**

### **Objective**

Create a JavaScript application that demonstrates JavaScript fundamentals, tokens, variables, data types, hoisting, and array built-in functions.

### **Requirements**

**1. JavaScript Introduction & Tokens**

- Create a JavaScript file named `script.js`.
- Demonstrate identifiers, keywords, literals, operators, separators and comments.
- Display outputs using `console.log()`.

**2. Variables**

- Declare variables using `var`, `let` and `const`.
- Demonstrate the differences between `var`, `let` and `const`.
- Show variable reassignment and redeclaration wherever applicable.

**3. Hoisting**

- Demonstrate hoisting using `var`.
- Demonstrate hoisting behavior with `let` and `const`.
- Write separate examples for each.

**4. Data Types**

Create variables to demonstrate the following data types:

- Number
- String
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object

Use `typeof` to identify the data types.

**5. Arrays**

Create an array containing at least 10 student names.

Demonstrate the following array built-in functions:

- `push()`
- `pop()`
- `shift()`
- `unshift()`
- `slice()`
- `splice()`
- `indexOf()`
- `includes()`
- `join()`
- `concat()`
- `reverse()`
- `sort()`
- `forEach()`
- `map()`
- `filter()`
- `find()`

**6. GitHub Profile README Creation**

Update your GitHub profile by creating or modifying the profile `README.md` file.

Your GitHub profile must include the following sections:

1\. **About Me**

- Introduce yourself.
- Mention your technical interests and career goals.

2\. **Technical Skills**

- Display programming languages, frontend technologies, backend technologies and databases.
- Use skill badges or technology icons.

3\. **GitHub Statistics**

- Display your GitHub statistics.
- Include total commits, repository counts and contribution activity.
- Display your most-used programming languages.

4\. **GitHub Streak**

- Display your GitHub contribution streak.

5\. **Repositories**

- Highlight at least 3 important GitHub repositories.
- Provide repository links and short descriptions.

6\. **Connect with Me**

- Add your LinkedIn profile.
- Add your GitHub profile.
- Add your professional email.
- Add other relevant social media links.

7\. **Profile Design**

- Add a professional introduction banner.
- Use suitable headings, icons and badges.
- Maintain a clean and attractive layout.
- Ensure the README looks good on desktop and mobile.

### **Additional Instructions**

1. Use external JavaScript (`script.js`).
2. Create an HTML page to display the application output.
3. Use `console.log()` to demonstrate JavaScript concepts.
4. Add meaningful comments for each concept.
5. Use real-time student-related examples.
6. Do not use JavaScript frameworks or libraries.
7. Write separate examples for each concept.
8. Create a GitHub repository for the JavaScript application.
9. Push your project to GitHub.
10. Update your GitHub profile README and verify that all sections are visible.

### **Expected Output**

**Part 1: JavaScript Application**

- Student information stored in variables.
- Different JavaScript data types.
- Variable declaration and hoisting behavior.
- Student names stored and manipulated using arrays.
- Array methods with before-and-after outputs.

**Part 2: GitHub Profile**

[Personalizando o README do seu perfil do GitHub](https://images.openai.com/static-rsc-4/MYRv5PKB4KvbbCHzzYP1AsATl0IQJHT1L2gC5J-RFw0QyHXhxDQPw8gm7lEzwHVyhhbMqo9G7cyC2aTERH1-2YGewa3lxdOxUiSewBeXNj31i1ELAEqzSEA-IYVg2wjMLDkF2BwkbxWdLpGRqZddHzH0aAkhxwMDGEO_YUZ-zpw?purpose=inline)

[kauefraga.dev](https://kauefraga.dev/blog/personalizando-o-readme-do-seu-perfil-do-github/?utm_source=chatgpt.com)

- Professional GitHub profile.
- About Me section.
- Technical Skills section.
- GitHub statistics and commit activity.
- Repository highlights.
- Connect with Me section.*/





console.clear();

function heading(title) {
    console.log(
        "%c========== " + title + " ==========",
        "color: blue; font-size: 16px; font-weight: bold;"
    );
}

function operation(name, before, after) {
    console.log("%c" + name, "color: green; font-weight: bold;");
    console.log("Before:", before);
    console.log("After:", after);
    console.log("------------------------------");
}

heading("JavaScript Introduction");

console.log("Student Management Application");

console.log("Identifiers: name, age, student");
console.log("Keywords: var, let, const");
console.log("Literals: Jaswanth Krishna, 21, true");
console.log("Operators: +, -, *, =");
console.log("Separators: (), {}, [], ;, ,");

let studentName = "Jaswanth Krishna";
let age = 21;
let course = "B.Tech IT";

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Course:", course);


heading("Variables");

var college = "SRGEC";
console.log("Original College:", college);

college = "Gudlavalleru Engineering College";
console.log("After Reassignment:", college);

college = "SRGEC";
console.log("Final College:", college);

let marks = 85;
console.log("Original Marks:", marks);

marks = 90;
console.log("Updated Marks:", marks);

const rollNumber = 101;
console.log("Roll Number:", rollNumber);

console.log("var: Redeclaration and reassignment allowed");
console.log("let: Reassignment allowed, redeclaration not allowed");
console.log("const: Redeclaration and reassignment not allowed");


heading("Hoisting");

console.log("Before declaration, a =", a);

var a = 10;

console.log("After declaration, a =", a);

try {
    console.log(b);
} catch (error) {
    console.warn("Let Hoisting:", error.message);
}

let b = 20;
console.log("After declaration, b =", b);

try {
    console.log(c);
} catch (error) {
    console.warn("Const Hoisting:", error.message);
}

const c = 30;
console.log("After declaration, c =", c);


heading("JavaScript Data Types");

let number = 100;
let string = "JavaScript";
let boolean = true;
let undefinedValue;
let nullValue = null;
let bigNumber = 12345678901234567890n;
let symbolValue = Symbol("student");

let student = {
    name: "Jaswanth Krishna",
    age: 21,
    course: "B.Tech IT"
};

console.table([
    { Value: number, DataType: typeof number },
    { Value: string, DataType: typeof string },
    { Value: boolean, DataType: typeof boolean },
    { Value: undefinedValue, DataType: typeof undefinedValue },
    { Value: nullValue, DataType: typeof nullValue },
    { Value: bigNumber.toString(), DataType: typeof bigNumber },
    { Value: symbolValue.toString(), DataType: typeof symbolValue },
    { Value: JSON.stringify(student), DataType: typeof student }
]);

console.log("typeof null returns object due to historical JavaScript behavior.");

document.getElementById("details").innerHTML =
    "Name: " + studentName +
    "<br>Age: " + age +
    "<br>Course: " + course +
    "<br>College: " + college +
    "<br>Marks: " + marks +
    "<br>Roll Number: " + rollNumber;


heading("Array Operations");

let students = [
    "Jaswanth",
    "Krishna",
    "Mohith",
    "Kumar",
    "Sai",
    "Hemanth",
    "suresh",
    "Raina",
    "Rahul",
    "Sai"
];

console.log("Original Array:");
console.table(students);

let beforePush = [...students];
students.push("Ramesh");
operation("Push - Add element at end", beforePush, students);

let beforePop = [...students];
students.pop();
operation("Pop - Remove last element", beforePop, students);

let beforeShift = [...students];
students.shift();
operation("Shift - Remove first element", beforeShift, students);

let beforeUnshift = [...students];
students.unshift("Jaswanth");
operation("Unshift - Add element at beginning", beforeUnshift, students);

heading("Slice");

let selectedStudents = students.slice(0, 3);
console.log("Original Array:", students);
console.log("Selected Students:", selectedStudents);

heading("Splice");

let beforeSplice = [...students];
students.splice(2, 1, "Mohith");
operation("Splice - Replace an element", beforeSplice, students);

heading("IndexOf");

console.log("Index of Rahul:", students.indexOf("Rahul"));

heading("Includes");

console.log("Is Kumar available?", students.includes("Kumar"));

heading("Join");

console.log("Joined Students:", students.join(", "));

heading("Concat");

let newStudents = ["sai", "Hemanth"];
let allStudents = students.concat(newStudents);

console.log("Original Array:", students);
console.log("New Array:", newStudents);
console.log("Combined Array:", allStudents);

heading("Reverse");

let reverseStudents = [...students].reverse();

console.log("Original Array:", students);
console.log("Reversed Array:", reverseStudents);

heading("Sort");

let sortedStudents = [...students].sort();

console.log("Original Array:", students);
console.log("Sorted Array:", sortedStudents);

heading("ForEach");

students.forEach(function(name, index) {
    console.log("Index:", index, "Student:", name);
});

heading("Map");

let upperNames = students.map(function(name) {
    return name.toUpperCase();
});

console.log("Original Names:", students);
console.log("Uppercase Names:", upperNames);

heading("Filter");

let filteredNames = students.filter(function(name) {
    return name.length > 4;
});

console.log("Students with more than 4 characters:", filteredNames);

heading("Find");

let foundStudent = students.find(function(name) {
    return name.startsWith("S");
});

console.log("First student whose name starts with S:", foundStudent);


document.getElementById("students").innerHTML =
    students.join("<br>");

document.getElementById("types").innerHTML =
    "Number: " + typeof number +
    "<br>String: " + typeof string +
    "<br>Boolean: " + typeof boolean +
    "<br>Undefined: " + typeof undefinedValue +
    "<br>Null: " + typeof nullValue +
    "<br>BigInt: " + typeof bigNumber +
    "<br>Symbol: " + typeof symbolValue +
    "<br>Object: " + typeof student;

heading("Application Completed");

console.log("All operations executed successfully!");
