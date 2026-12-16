
// ==========================================
// SECTION 1: VALUE & REFERENCE DATATYPE
// ==========================================

// Q1
{
    let score = 85;
    let newScore = score;
    newScore = 95;
    console.log(score, newScore);
}

// Q2
{
    let student = { name: "Chetan", age: 21 };
    let temp = student;
    temp.name = "Rahul";
    console.log(student, temp);
}

// Q3
{
    let marks = [70, 80, 90];
    let copyMarks = marks;
    copyMarks.push(95);
    console.log(marks, copyMarks);
}

// Q4
{
    let city = "Pune";
    let newCity = city;
    newCity = "Mumbai";
    console.log(city, newCity);
}

// Q5
{
    var a = 40;
    var b = a;
    b = 60;
    console.log(a, b);
}

// Q6
{
    var obj1 = { name: "Priya" };
    var obj2 = obj1;
    obj2.name = "Sneha";
    console.log(obj1.name);
}

// Q7
{
    let a = 10;
    let b = a;
    b = 20;
    console.log(a);

    let x = { name: "Amit" };
    let y = x;
    y.name = "Raj";
    console.log(x.name);
}


// ==========================================
// SECTION 2: CALL BY VALUE & CALL BY SHARING
// ==========================================

// Q1
{
    function updateNumber(num) {
        num = 100;
    }

    let number = 50;
    updateNumber(number);
    console.log(number);
}

// Q2
{
    function updateStudent(student) {
        student.marks = 95;
    }

    let student = { name: "Rahul", marks: 80 };
    updateStudent(student);
    console.log(student);
}

// Q3
{
    function addLanguage(arr) {
        arr.push("JavaScript");
    }

    let languages = ["HTML", "CSS"];
    addLanguage(languages);
    console.log(languages);
}

// Q4
{
    function changeObject(obj) {
        obj = { name: "Priya", age: 22 };
    }

    let person = { name: "Rahul", age: 20 };
    changeObject(person);
    console.log(person);
}

// Q5
{
    function change(x) {
        x = 200;
    }

    var num = 50;
    change(num);
    console.log(num);
}

// Q6
{
    function update(obj) {
        obj.city = "Delhi";
    }

    var person = { city: "Jaipur" };
    update(person);
    console.log(person.city);
}

// Q7
{
    let student = { name: "Amit" };

    function change(obj) {
        obj.name = "Raj";
    }

    change(student);
    console.log(student.name);
}


// ==========================================
// SECTION 3: MUTABILITY & IMMUTABILITY
// ==========================================

// Q1
{
    let user = { name: "Meera" };
    user.name = "Ananya";
    console.log(user);
}

// Q2
{
    let colors = ["Red", "Blue"];
    colors.push("Green");
    console.log(colors);
}

// Q3
{
    let student = { name: "Rahul", marks: 80 };
    Object.freeze(student);

    student.marks = 95;
    student.city = "Ahmedabad";

    console.log(student);
}

// Q4
{
    let numbers = [10, 20, 30];
    Object.freeze(numbers);

    try {
        numbers.push(40);
        numbers[0] = 100;
    } catch (error) {
        console.log(error.message);
    }

    console.log(numbers);
}

// Q5
{
    var str = "Hello";
    str[0] = "h";
    console.log(str);
}

// Q6
{
    var book = { title: "JS" };
    Object.freeze(book);

    book.title = "JavaScript";
    book.pages = 300;

    console.log(book);
}

// Q7
{
    let obj = { name: "Amit" };
    obj.name = "Raj";

    Object.freeze(obj);
    obj.name = "Rahul";

    console.log(obj);
}


// ==========================================
// SECTION 4: OBJECT BUILT-IN METHODS
// ==========================================

// Q1 - Object.keys()
{
    let student = {
        name: "Rahul",
        age: 21,
        city: "Ahmedabad"
    };

    console.log(Object.keys(student));
}

// Q2 - Object.values()
{
    let student = {
        name: "Rahul",
        age: 21,
        city: "Ahmedabad"
    };

    console.log(Object.values(student));
}

// Q3 - Object.entries()
{
    let student = {
        name: "Rahul",
        age: 21,
        city: "Ahmedabad"
    };

    let result = Object.entries(student);

    for (let i = 0; i < result.length; i++) {
        console.log(result[i]);
    }
}

// Q4 - Object.assign()
{
    let obj1 = { name: "Rahul" };
    let obj2 = { age: 21 };

    let result = Object.assign({}, obj1, obj2);
    console.log(result);
}

// Q5 - this keyword
{
    var car = {
        brand: "Tata",
        model: "Nexon",

        info: function() {
            console.log(this.brand + " " + this.model);
        }
    };

    car.info();
}

// Q6 - in operator
{
    var user = { name: "Rohan", age: 22 };

    console.log("name" in user);
    console.log("city" in user);
}

// Q7 - this example
{
    let person = {
        name: "Vedika",
        age: 17,

        show: function() {
            console.log(this.name);
            console.log(this.age);
        }
    };

    person.show();
}


// ==========================================
// SECTION 5: COPYING OBJECTS & ARRAYS
// ==========================================

// Q1 - Object.assign()
{
    let s1 = { name: "Rahul", marks: 80 };
    let copy = Object.assign({}, s1);

    copy.marks = 95;

    console.log(s1);
    console.log(copy);
}

// Q2 - Spread operator
{
    let student = { name: "Amit", age: 20 };
    let copy = { ...student };

    copy.name = "Raj";

    console.log(student);
    console.log(copy);
}

// Q3 - slice()
{
    let arr1 = [10, 20, 30];
    let copy = arr1.slice();

    copy.push(40);

    console.log(arr1);
    console.log(copy);
}

// Q4 - Array spread
{
    let arr = [10, 20, 30];
    let copy = [...arr];

    copy[0] = 100;

    console.log(arr);
    console.log(copy);
}

// Q5
{
    var obj1 = { x: 10 };
    var obj2 = Object.assign({}, obj1);

    obj2.x = 20;

    console.log(obj1.x);
    console.log(obj2.x);
}

// Q6
{
    var a = [1, 2, 3];
    var b = [...a];

    b.push(4);

    console.log(a);
    console.log(b);
}

// Q7
{
    let a = { name: "Amit" };
    let b = a;
    let c = Object.assign({}, a);

    b.name = "Raj";

    console.log(a.name);
    console.log(c.name);
}


// ==========================================
// SECTION 6: JSON
// ==========================================

// Q1 - JSON.stringify()
{
    let student = {
        name: "Rahul",
        age: 21,
        city: "Ahmedabad"
    };

    let jsonData = JSON.stringify(student);
    console.log(jsonData);
}

// Q2 - JSON.parse()
{
    let jsonData = '{"name":"Rahul","age":21,"city":"Ahmedabad"}';

    let obj = JSON.parse(jsonData);
    console.log(obj.name);
}

// Q3 - Convert and modify
{
    let student = { name: "Amit", marks: 80 };

    let str = JSON.stringify(student);
    let copy = JSON.parse(str);

    copy.marks = 95;

    console.log(student);
    console.log(copy);
}

// Q4 - Manual JSON
{
    let jsonStr = '{"name":"Priya","marks":90}';
    let student = JSON.parse(jsonStr);

    console.log(student.marks);
}

// Q5
{
    var student = { name: "Sneha", marks: 91 };
    var str = JSON.stringify(student);

    console.log(str);
}

// Q6
{
    var jsonStr = '{"name":"Ravi","age":23}';
    var obj = JSON.parse(jsonStr);

    console.log(obj.name);
}

// Q7
{
    let student = {
        name: "Rahul",
        marks: 90,

        show: function() {
            console.log(this.name);
        }
    };

    let jsonData = JSON.stringify(student);
    console.log(jsonData);
}


// ==========================================
// SECTION 7: SHALLOW COPY & DEEP COPY
// ==========================================

// Q1 - Shallow copy
{
    let original = {
        name: "Rahul",
        address: { city: "Pune" }
    };

    let copy = Object.assign({}, original);
    copy.address.city = "Ahmedabad";

    console.log(original);
    console.log(copy);
}

// Q2 - Deep copy
{
    let original = {
        name: "Rahul",
        address: { city: "Pune" }
    };

    let copy = JSON.parse(JSON.stringify(original));
    copy.address.city = "Ahmedabad";

    console.log(original);
    console.log(copy);
}

// Q3 - Array inside object
{
    let original = {
        name: "Rahul",
        subjects: ["HTML", "CSS"]
    };

    let copy = Object.assign({}, original);
    copy.subjects.push("JavaScript");

    console.log(original.subjects);
    console.log(copy.subjects);
}

// Q4 - Shallow and Deep
{
    let original = {
        name: "Amit",
        address: { city: "Surat" }
    };

    let shallow = Object.assign({}, original);
    let deep = JSON.parse(JSON.stringify(original));

    shallow.address.city = "Rajkot";
    deep.address.city = "Mumbai";

    console.log(original.address.city);
    console.log(shallow.address.city);
    console.log(deep.address.city);
}

// Q5
{
    var original = {
        name: "Priya",
        address: { city: "Surat" }
    };

    var shallow = Object.assign({}, original);
    shallow.address.city = "Ahmedabad";

    console.log(original.address.city);
}

// Q6
{
    var original = {
        name: "Priya",
        address: { city: "Surat" }
    };

    var deep = JSON.parse(JSON.stringify(original));
    deep.address.city = "Rajkot";

    console.log(original.address.city);
}

// Q7
{
    let student = {
        name: "Rahul",
        address: { city: "Ahmedabad" }
    };

    let shallow = { ...student };
    let deep = JSON.parse(JSON.stringify(student));

    shallow.address.city = "Surat";
    deep.address.city = "Rajkot";

    console.log(student);
    console.log(shallow);
    console.log(deep);
}


// ==========================================
// SECTION 8: NESTED OBJECTS & ARRAYS
// ==========================================

// Q1
{
    let student = {
        name: "Rahul",
        address: {
            city: "Ahmedabad",
            pincode: 380001
        }
    };

    console.log(student.address.city);
}

// Q2
{
    let students = [
        { name: "Rahul", marks: 80 },
        { name: "Priya", marks: 90 },
        { name: "Amit", marks: 85 }
    ];

    console.log(students[1].name);
}

// Q3
{
    let students = [
        { name: "Rahul", marks: 80 },
        { name: "Priya", marks: 90 }
    ];

    students.push({ name: "Amit", marks: 85 });
    students[0].marks = 95;

    console.log(students);
}

// Q4
{
    let batch = {
        batchName: "JavaScript",
        students: [
            { name: "Rahul" },
            { name: "Priya" }
        ]
    };

    console.log(batch.students[0].name);
}

// Q5
{
    var student = {
        name: "Rohan",
        address: {
            city: "Pune",
            pincode: 411001
        }
    };

    console.log(student.address.city);

    student.address.city = "Mumbai";
    console.log(student.address.city);
}

// Q6
{
    var students = [
        { name: "Meera", marks: 88 },
        { name: "Kabir", marks: 76 }
    ];

    students.push({ name: "Ananya", marks: 92 });
    console.log(students[2].name);
}

// Q7
{
    let college = {
        name: "ABC College",
        students: [
            { name: "Rahul", marks: 80 },
            { name: "Priya", marks: 90 }
        ]
    };

    console.log(college.students[1].name);
}


// ==========================================
// SECTION 8 ADDITIONAL: NESTED OBJECTS
// ==========================================

// Q1
{
    let book = {
        title: "JavaScript",
        publisher: {
            name: "Tech Publication",
            year: 2025
        }
    };

    console.log(book.publisher.name);
}

// Q2
{
    var order = {
        orderId: 101,
        customer: {
            name: "Kabir",
            address: {
                city: "Pune",
                pincode: 411001
            }
        }
    };

    order.customer.address.city = "Hyderabad";
    order.customer.address.landmark = "City Center";

    console.log(order);
}

// Q3
{
    var hotel = {
        name: "Sea View",
        location: {
            city: "Goa",
            pincode: 403001,
            state: "Goa"
        }
    };

    delete hotel.location.pincode;
    console.log(hotel);
}

// Q4
{
    var movie = {
        title: "Inception",
        details: {
            director: "Nolan",
            year: 2010
        }
    };

    movie.details.year = 2010;
    movie.details.rating = 8.8;

    console.log(movie.details);
}

// Q5
{
    var product = {
        id: 501,
        info: {
            brand: "Sony",
            price: 45000
        }
    };

    delete product.info.price;

    console.log(product.info.brand);
    console.log(product.info.price);
}


// ==========================================
// SECTION 8 ADDITIONAL: ARRAYS OF OBJECTS
// ==========================================

// Q1
{
    let books = [
        { title: "Python", price: 300 },
        { title: "JavaScript", price: 400 },
        { title: "HTML", price: 200 },
        { title: "CSS", price: 250 }
    ];

    console.log(books[2].title);
}

// Q2
{
    var products = [
        { name: "Laptop", price: 50000 },
        { name: "Mobile", price: 20000 },
        { name: "Tablet", price: 15000 }
    ];

    products.push({ name: "Computer", price: 60000 });
    products[0].price = 55000;

    console.log(products);
}

// Q3
{
    var movies = [
        { title: "Interstellar", rating: 8.6 },
        { title: "Inception", rating: 8.8 },
        { title: "Tenet", rating: 7.5 },
        { title: "Dunkirk", rating: 7.8 },
        { title: "Gravity", rating: 8.7 }
    ];

    let result = [];

    for (let i = 0; i < movies.length; i++) {
        if (movies[i].rating >= 8) {
            result.push(movies[i]);
        }
    }

    result.sort(function(a, b) {
        return b.rating - a.rating;
    });

    console.log(result);
}

// Q4
{
    var cars = [
        { brand: "Hyundai", price: 900000 },
        { brand: "Tata", price: 750000 },
        { brand: "Honda", price: 1100000 },
        { brand: "Maruti", price: 650000 }
    ];

    cars.sort(function(a, b) {
        return a.price - b.price;
    });

    console.log(cars);
}

// Q5
{
    var courses = [
        { name: "HTML", fees: 3000 },
        { name: "CSS", fees: 2500 },
        { name: "JavaScript", fees: 5000 },
        { name: "React", fees: 7000 }
    ];

    let total = 0;

    for (let i = 0; i < courses.length; i++) {
        total += courses[i].fees;
    }

    let average = total / courses.length;

    console.log("Total:", total);
    console.log("Average:", average);
}

// Q6
{
    var books = [
        { title: "Atomic Habits", price: 400 },
        { title: "Deep Work", price: 350 }
    ];

    books.push({ title: "Ikigai", price: 300 });
    books[0].price = 450;

    console.log(books[2].title);
    console.log(books[0].price);
}

// Q7
{
    var orders = [
        { id: 1, amount: 1500 },
        { id: 2, amount: 2200 },
        { id: 3, amount: 1800 }
    ];

    var result = [];

    for (var i = 0; i < orders.length; i++) {
        if (orders[i].amount > 1600) {
            result.push(orders[i]);
        }
    }

    console.log(result.length);
}


// ==========================================
// SECTION 8 ADDITIONAL: OBJECTS INSIDE OBJECTS
// ==========================================

// Q1
{
    let library = {
        name: "My Library",
        books: [
            { title: "Python", author: "John" },
            { title: "JavaScript", author: "David" }
        ]
    };

    console.log(library.books[1].author);
}

// Q2
{
    var store = {
        name: "Tech World",
        customers: [
            { name: "Ravi", city: "Delhi" },
            { name: "Sneha", city: "Jaipur" },
            { name: "Harsh", city: "Mumbai" }
        ]
    };

    console.log(store.customers[1].city);
}

// Q3
{
    var shop = {
        shopName: "Gadget Hub",
        items: [
            { name: "Mouse", price: 800 },
            { name: "Keyboard", price: 1500 },
            { name: "Monitor", price: 12000 }
        ]
    };

    shop.items[1].price = 2000;
    console.log(shop.items);
}

// Q4
{
    var college = {
        name: "Code Institute",
        batches: [
            { id: "A1", strength: 30 },
            { id: "B1", strength: 25 }
        ]
    };

    college.batches[1].strength = 28;

    console.log(college.batches[1].id);
    console.log(college.batches[1].strength);
}

// Q5
{
    var platform = {
        name: "LearnHub",
        courses: [
            { title: "Python", duration: 40 },
            { title: "Java", duration: 50 },
            { title: "C++", duration: 45 }
        ]
    };

    var total = 0;

    for (var i = 0; i < platform.courses.length; i++) {
        total += platform.courses[i].duration;
    }

    console.log(total);
}


// ==========================================
// EXTRA MIXED QUESTIONS: FILTERING & SORTING
// ==========================================

// Q6
{
    var products = [
        { name: "Headphones", price: 2500 },
        { name: "Smartwatch", price: 8000 },
        { name: "Speaker", price: 3500 },
        { name: "Camera", price: 22000 },
        { name: "Powerbank", price: 1500 }
    ];

    let result = [];

    for (let i = 0; i < products.length; i++) {
        if (products[i].price < 20000) {
            result.push(products[i]);
        }
    }

    result.sort(function(a, b) {
        return a.price - b.price;
    });

    console.log(result);
}

// Q7
{
    var movies = [
        { title: "Avatar", rating: 7.8 },
        { title: "Endgame", rating: 8.4 },
        { title: "Joker", rating: 8.4 },
        { title: "Tenet", rating: 7.4 },
        { title: "Dune", rating: 8.0 }
    ];

    movies.sort(function(a, b) {
        return b.rating - a.rating;
    });

    let result = [];

    for (let i = 0; i < movies.length; i++) {
        if (movies[i].rating >= 8) {
            result.push(movies[i].title);
        }
    }

    console.log(movies);
    console.log(result);
}
