
// ==========================================
// 1. WHAT ARE ENHANCED OBJECT LITERALS
// ==========================================

// Q1
let book = {
    title: "JavaScript",
    author: "John",
    price: 500,
    pages: 250
};
console.log(book);

// Q2
function createEmployee1(name, age, department, salary) {
    return { name, age, department, salary };
}
console.log(createEmployee1("Rahul", 25, "IT", 50000));

// Q3
function createProduct(name, price, category, rating) {
    return {
        name,
        price,
        category,
        discountPrice(discount) {
            return price - (price * discount / 100);
        },
        [`${category}Rating`]: rating
    };
}
let product1 = createProduct("Mobile", 20000, "Electronics", 4.5);
console.log(product1);
console.log(product1.discountPrice(10));


// ==========================================
// 2. PROPERTY SHORTHAND
// ==========================================

// Q1
let name = "Rahul";
let age = 20;
let city = "Ahmedabad";

let student1 = { name, age, city };
console.log(student1);

// Q2
function createMobile(brand, model, price) {
    return { brand, model, price };
}
console.log(createMobile("Samsung", "S24", 50000));

// Q3
function createEmployee2(name, age, salary, department, isPermanent = true) {
    let joiningYear = new Date().getFullYear();
    let annualSalary = salary * 12;

    return {
        name,
        age,
        salary,
        department,
        isPermanent,
        joiningYear,
        annualSalary
    };
}
console.log(createEmployee2("Priya", 22, 30000, "IT"));


// ==========================================
// 3. METHOD SHORTHAND
// ==========================================

// Q1
let calculator = {
    a: 10,
    b: 20,

    add() {
        console.log(this.a + this.b);
    }
};
calculator.add();

// Q2
let student2 = {
    name: "Rahul",
    age: 20,
    marks: 75,

    showDetails() {
        console.log(this.name, this.age, this.marks);
    },

    checkResult() {
        if (this.marks >= 40) {
            console.log("Pass");
        } else {
            console.log("Fail");
        }
    }
};
student2.showDetails();
student2.checkResult();

// Q3
let bankAccount = {
    accountHolder: "Rahul",
    balance: 10000,
    accountNumber: 123456,

    deposit(amount) {
        this.balance += amount;
        console.log("Deposit successful");
    },

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdraw successful");
        } else {
            console.log("Insufficient balance");
        }
    },

    checkBalance() {
        console.log("Balance:", this.balance);
    },

    transfer(amount, anotherAccount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            anotherAccount.balance += amount;
            console.log("Transfer successful");
        } else {
            console.log("Insufficient balance");
        }
    }
};

let account2 = {
    accountHolder: "Priya",
    balance: 5000
};

bankAccount.deposit(2000);
bankAccount.withdraw(1000);
bankAccount.transfer(3000, account2);
bankAccount.checkBalance();
console.log(account2.balance);


// ==========================================
// 4. COMPUTED PROPERTY NAMES
// ==========================================

// Q1
const key = "marks";
let marksObject = {
    [key]: 95
};
console.log(marksObject);

// Q2
const subject1 = "Maths";
const subject2 = "Science";
const subject3 = "English";

let studentMarks = {
    [subject1]: 90,
    [subject2]: 85,
    [subject3]: 92
};
console.log(studentMarks);

// Q3
function createReport(studentName, year, marks) {
    return {
        name: studentName,
        year,
        [`marks_${year}`]: marks,
        [`result_${year}`]: marks >= 40 ? "Pass" : "Fail"
    };
}
console.log(createReport("Arjun", 2025, 85));


// ==========================================
// 5. COMBINING ALL THREE FEATURES
// ==========================================

// Q1
let studentName = "Rahul";
let studentAge = 20;
let subject = "Maths";

let student3 = {
    name: studentName,
    age: studentAge,

    [subject]: 95,

    showDetails() {
        console.log(this.name, this.age, this.Maths);
    }
};
student3.showDetails();

// Q2
let productName = "Laptop";
let productPrice = 50000;
let quantity = 2;
let location = "Ahmedabad";

let product2 = {
    name: productName,
    price: productPrice,
    quantity,

    calculateTotal() {
        return this.price * this.quantity;
    },

    [location]: 100
};
console.log(product2);
console.log(product2.calculateTotal());

// Q3
function createEmployee3(name, age, department, salary, joiningYear) {
    let currentYear = new Date().getFullYear();

    return {
        name,
        age,
        department,
        salary,
        joiningYear,

        [`experience_${joiningYear}`]: currentYear - joiningYear,

        showDetails() {
            console.log("Name:", this.name);
            console.log("Age:", this.age);
            console.log("Department:", this.department);
            console.log("Salary:", this.salary);
            console.log("Joining Year:", this.joiningYear);
            console.log("Experience:", this[`experience_${joiningYear}`]);
        },

        calculateBonus() {
            return this.salary * 12 * 0.10;
        }
    };
}

let employee = createEmployee3("Rahul", 25, "IT", 30000, 2022);
employee.showDetails();
console.log("Bonus:", employee.calculateBonus());


// ==========================================
// 6. PRACTICAL USE CASES
// ==========================================

// Q1
function getStudent() {
    let name = "Rahul";
    let age = 20;
    let branch = "Computer Science";

    return { name, age, branch };
}
console.log(getStudent());

// Q2
function createFormData(fieldName, value) {
    return {
        [fieldName]: value
    };
}
console.log(createFormData("email", "student@gmail.com"));

// Q3
function sendResponse(statusCode, data, message) {
    return {
        statusCode,
        data,
        message,
        timestamp: Date.now(),
        [`http_${statusCode}`]: statusCode < 400
    };
}
console.log(sendResponse(200, { name: "Rahul" }, "Success"));
