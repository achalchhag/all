const mysql = require("mysql");
const readline = require("readline");

// MySQL connection
const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "studentdb",
    port: 3306
});

// Read user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Connect MySQL
con.connect((err) => {
    if (err) throw err;
    console.log("Connected to MySQL!");
    mainMenu();
});

// Menu
function mainMenu() {
    console.log("\n--- Student CRUD ---");
    console.log("1. Insert Student");
    console.log("2. Display Students");
    console.log("3. Update Age where ID=2");
    console.log("4. Delete students age < 18");
    console.log("5. Delete by ID");
    console.log("6. Exit");

    rl.question("Enter choice: ", (choice) => {
        switch (choice) {
            case "1":
                insertStudent();
                break;
            case "2":
                displayStudents();
                break;
            case "3":
                updateStudent();
                break;
            case "4":
                deleteUnderage();
                break;
            case "5":
                deleteById();
                break;
            case "6":
                rl.close();
                con.end();
                break;
            default:
                mainMenu();
        }
    });
}

// Insert
function insertStudent() {
    rl.question("Enter name: ", (name) => {
        rl.question("Enter age: ", (age) => {
            con.query(
                "INSERT INTO students(name, age) VALUES (?, ?)",
                [name, age],
                (err, result) => {
                    if (err) throw err;
                    console.log("Student Inserted!");
                    mainMenu();
                }
            );
        });
    });
}

// Display
function displayStudents() {
    con.query("SELECT * FROM students", (err, result) => {
        if (err) throw err;
        console.table(result);
        mainMenu();
    });
}

// Update
function updateStudent() {
    rl.question("Enter new age for ID 2: ", (age) => {
        con.query(
            "UPDATE students SET age=? WHERE id=2",
            [age],
            (err, result) => {
                if (err) throw err;
                console.log("Student Updated!");
                mainMenu();
            }
        );
    });
}

// Delete under age
function deleteUnderage() {
    con.query(
        "DELETE FROM students WHERE age < 18",
        (err, result) => {
            if (err) throw err;
            console.log("Underage students deleted!");
            mainMenu();
        }
    );
}

// Delete by ID
function deleteById() {
    rl.question("Enter ID to delete: ", (id) => {
        con.query(
            "DELETE FROM students WHERE id=?",
            [id],
            (err, result) => {
                if (err) throw err;
                console.log("Student deleted!");
                mainMenu();
            }
        );
    });
}