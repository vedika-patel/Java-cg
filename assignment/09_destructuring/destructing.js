// ============================================================
// 1. ARRAY DESTRUCTURING
// ============================================================

// 1. Array destructuring unpacks array elements into variables by position.
// It makes code shorter and easier to read.

// 2. Output: Riya / 25 / Developer
{
  let employee = ["Riya", 25, "Developer"];
  let [name, age, role] = employee;
  console.log(name, age, role);
}

// 3. Arrays use square brackets, not object curly braces.
{
  let colors = ["Red", "Green", "Blue"];
  let [first, second, third] = colors;
  console.log(first, second, third);
}

// 4.
{
  let product = ["Laptop", 55000, 2];
  let [productName, price, quantity] = product;
  console.log(productName, price, quantity);
}

// 5.
{
  let languages = ["JavaScript", "Python", "Java", "C++", "PHP"];
  let [language1, language2, language3] = languages;
  console.log(language1, language2, language3);
}

// 6. Skip department by leaving its position empty.
{
  let employee = ["Karan", "IT", 25000, "Ahmedabad"];
  let [name, , salary, city] = employee;
  console.log(name, salary, city);
}

// 7.
{
  let book = ["Wings of Fire", "A. P. J. Abdul Kalam", 250, 1999];
  let [title, author, price, year] = book;
  console.log(`${title} was written by ${author}, costs ₹${price}, and was published in ${year}.`);
}

// ============================================================
// 2. SKIP VALUES IN ARRAY DESTRUCTURING
// ============================================================

// 1. Leave an empty space between commas to skip an array position.
// Example: let [first, , third] = [10, 20, 30];

// 2. Output: 10 / 30 / 50
{
  let numbers = [10, 20, 30, 40, 50];
  let [first, , third, , fifth] = numbers;
  console.log(first, third, fifth);
}

// 3. Add an empty position for the second element.
{
  let fruits = ["Apple", "Mango", "Orange"];
  let [first, , third] = fruits;
  console.log(first, third);
}

// 4.
{
  let subjects = ["Maths", "Science", "English", "Computer", "Physics"];
  let [first, , , fourth] = subjects;
  console.log(first, fourth);
}

// 5.
{
  let person = ["Riya", 22, "Female", "Surat", "Developer"];
  let [name, , , city, profession] = person;
  console.log(name, city, profession);
}

// 6.
{
  let details = ["Laptop", 45000, "Dell", 2, "Electronics"];
  let [productName, , brand, , category] = details;
  console.log(productName, brand, category);
}

// 7.
{
  let days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  let [first, , third, , fifth, , seventh] = days;
  console.log(first, third, fifth, seventh);
}

// ============================================================
// 3. DEFAULT VALUES IN ARRAY DESTRUCTURING
// ============================================================

// 1. A default value is used when the array position is missing
// or contains undefined. It is not used for null.

// 2. Output: Amit / IT
{
  let employee = ["Amit"];
  let [name, department = "IT"] = employee;
  console.log(name, department);
}

// 3. This code is already correct; price is missing, so 15000 is used.
{
  let product = ["Mobile"];
  let [name, price = 15000] = product;
  console.log(name);
  console.log(price); // 15000
}

// 4.
{
  let person = ["Neha"];
  let [name, age = 20, city = "Surat"] = person;
  console.log(name, age, city);
}

// 5.
{
  let laptop = ["HP", 55000];
  let [brand, price, ram = "8GB", storage = "512GB"] = laptop;
  console.log(brand, price, ram, storage);
}

// 6. Output: JavaScript / ES6 / null.
// undefined triggers the default; null is an actual value, so it remains null.
{
  let data = ["JavaScript", undefined, null];
  let [language, version = "ES6", category = "Programming"] = data;
  console.log(language, version, category);
}

// 7.
{
  let student = ["Aarav", 85];
  let [name, marks, grade = "Not Assigned"] = student;
  console.log(name, marks, grade);
}

// ============================================================
// 4. SWAP VARIABLES USING DESTRUCTURING
// ============================================================

// 1. Swapping means exchanging variable values.
// Use: [a, b] = [b, a]; No third variable is needed.

// 2. Output: 100 / 50
{
  let x = 50;
  let y = 100;
  [x, y] = [y, x];
  console.log(x, y);
}

// 3. Correct swap: [a, b] = [b, a];
{
  let a = 15;
  let b = 25;
  [a, b] = [b, a];
  console.log(a, b);
}

// 4.
{
  let firstName = "Riya";
  let lastName = "Patel";
  [firstName, lastName] = [lastName, firstName];
  console.log(firstName, lastName);
}

// 5. Rotation: c goes to a, a to b, b to c.
{
  let a = 10, b = 20, c = 30;
  [a, b, c] = [c, a, b];
  console.log(a, b, c); // 30 10 20
}

// 6. Swap x and z; y stays unchanged.
{
  let x = 5, y = 10, z = 15;
  [x, z] = [z, x];
  console.log(x, y, z); // 15 10 5
}

// 7.
{
  let player1 = 70, player2 = 85, player3 = 90;
  [player1, player2, player3] = [player3, player1, player2];
  console.log("Player 1:", player1);
  console.log("Player 2:", player2);
  console.log("Player 3:", player3);
}

// ============================================================
// 5. REST OPERATOR (...) IN ARRAY DESTRUCTURING
// ============================================================

// 1. The rest operator gathers remaining array elements into a new array.
// It must be the last item in a destructuring pattern.

// 2. Output: 5 / 10 / [15, 20, 25]
{
  let numbers = [5, 10, 15, 20, 25];
  let [first, second, ...remaining] = numbers;
  console.log(first, second, remaining);
}

// 3. Rest must be last. Correct version:
{
  let subjects = ["Maths", "English", "Science", "Computer"];
  let [first, ...remaining] = subjects;
  console.log(first, remaining);
}

// 4.
{
  let cities = ["Surat", "Ahmedabad", "Rajkot", "Vadodara", "Mumbai", "Pune"];
  let [city1, city2, ...remainingCities] = cities;
  console.log(city1, city2, remainingCities);
}

// 5.
{
  let marks = [85, 90, 78, 92, 88, 95];
  let [firstMark, ...remainingMarks] = marks;
  console.log(firstMark, remainingMarks);
}

// 6.
{
  let students = ["Aarav", "Riya", "Neha", "Karan", "Priya", "Dhruv", "Mehul", "Ishita"];
  let [first, second, third, ...remainingStudents] = students;
  console.log(first, second, third);
  console.log(remainingStudents);
}

// 7.
{
  let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
  let [mainProduct, secondaryProduct, ...otherProducts] = products;
  console.log(mainProduct, secondaryProduct, otherProducts);
}

// ============================================================
// 6. OBJECT DESTRUCTURING
// ============================================================

// 1. Object destructuring extracts properties into variables by property name.
// Array destructuring uses position; object destructuring uses property names.

// 2. Output: Toyota / Fortuner / 2024
{
  let car = { brand: "Toyota", model: "Fortuner", year: 2024 };
  let { brand, model, year } = car;
  console.log(brand, model, year);
}

// 3. Rename name property to employeeName.
{
  let employee = { name: "Rohan", salary: 35000, department: "Sales" };
  let { name: employeeName, salary, department } = employee;
  console.log(employeeName, salary, department);
}

// 4.
{
  let mobile = { brand: "Samsung", model: "S24", price: 75000, color: "Black" };
  let { brand, model, price, color } = mobile;
  console.log(brand, model, price, color);
}

// 5.
{
  let person = { name: "Neha", age: 22, city: "Vadodara", profession: "Designer", country: "India" };
  let { name, city } = person;
  console.log(name, city);
}

// 6. Object properties can be extracted in any order.
{
  let course = { courseName: "Full Stack Development", duration: "6 Months", fees: 30000, mode: "Online" };
  let { mode, fees, courseName } = course;
  console.log(courseName, fees, mode);
}

// 7.
{
  let movie = { name: "3 Idiots", director: "Rajkumar Hirani", rating: 8.4, releaseYear: 2009 };
  let { name, director, rating, releaseYear } = movie;
  console.log(`${name}, directed by ${director}, has a rating of ${rating} and was released in ${releaseYear}.`);
}

// ============================================================
// 7. RENAME VARIABLES IN OBJECT DESTRUCTURING
// ============================================================

// 1. Renaming assigns an object's property to a differently named variable.
// Syntax: let { property: newVariable } = object;

// 2. Output: Dhruv / 24
{
  let user = { name: "Dhruv", age: 24 };
  let { name: userName, age: userAge } = user;
  console.log(userName, userAge);
}

// 3. The variable is productName, not name.
{
  let product = { name: "Keyboard", price: 1200 };
  let { name: productName, price } = product;
  console.log(productName);
  console.log(price);
}

// 4.
{
  let customer = { name: "Priya", city: "Rajkot", age: 25 };
  let { name: customerName, city: customerCity } = customer;
  console.log(customerName, customerCity);
}

// 5.
{
  let teacher = { name: "Amit", subject: "Mathematics", experience: 8 };
  let { name: teacherName, subject: subjectName, experience: yearsOfExperience } = teacher;
  console.log(teacherName, subjectName, yearsOfExperience);
}

// 6.
{
  let laptop = { brand: "Lenovo", price: 65000, processor: "Intel i7", ram: "16GB" };
  let { brand: laptopBrand, price: laptopPrice, processor: cpu, ram: memory } = laptop;
  console.log(laptopBrand, laptopPrice, cpu, memory);
}

// 7.
{
  let student = { name: "Riya" };
  let teacher = { name: "Karan" };
  let { name: studentName } = student;
  let { name: teacherName } = teacher;
  console.log(studentName, teacherName);
}

// ============================================================
// 8. DEFAULT VALUES IN OBJECT DESTRUCTURING
// ============================================================

// 1. A default is used if a property is missing or undefined.
// A property containing null does not trigger the default.

// 2. Output: Kunal / 25000
{
  let employee = { name: "Kunal" };
  let { name, salary = 25000 } = employee;
  console.log(name, salary);
}

// 3. The given code has role = "User". Change it to "Admin".
{
  let user = { username: "admin" };
  let { username, role = "Admin" } = user;
  console.log(username);
  console.log(role);
}

// 4.
{
  let student = { name: "Neha", branch: "Computer" };
  let { name, branch, semester = 3 } = student;
  console.log(name, branch, semester);
}

// 5.
{
  let order = { product: "Headphones", quantity: 2 };
  let { product, quantity, deliveryStatus = "Pending" } = order;
  console.log(product, quantity, deliveryStatus);
}

// 6. Output: Aarav / null / India.
// city is null, so null is kept. country is missing, so its default is used.
{
  let user = { name: "Aarav", city: null };
  let { name, city = "Ahmedabad", country = "India" } = user;
  console.log(name, city, country);
}

// 7.
{
  let event = { eventName: "Annual Function", location: "College Hall" };
  let {
    eventName,
    location,
    date = "Not Announced",
    organizer = "College Committee"
  } = event;
  console.log(eventName, location, date, organizer);
}

// ============================================================
// 9. NESTED OBJECT DESTRUCTURING
// ============================================================

// 1. Nested destructuring extracts properties from an object inside another
// object. It is useful for accessing deeply grouped data.

// 2. Output: Surat / Gujarat
{
  let employee = {
    name: "Mehul",
    address: { city: "Surat", state: "Gujarat" }
  };
  let { address: { city, state } } = employee;
  console.log(city, state);
}

// 3. Extract city inside location. The original pattern extracts the whole
// location object, not its city.
{
  let company = {
    name: "Tech Solutions",
    location: { city: "Pune", country: "India" }
  };
  let { location: { city } } = company;
  console.log(city);
}

// 4.
{
  let employee = { name: "Ravi", address: { street: "MG Road", city: "Ahmedabad" } };
  let { address: { street, city } } = employee;
  console.log(street, city);
}

// 5.
{
  let school = {
    schoolName: "Bright School",
    principal: { name: "Mr. Shah", experience: 15 },
    location: { city: "Surat", state: "Gujarat" }
  };
  let { principal: { name: principalName }, location: { city } } = school;
  console.log(principalName, city);
}

// 6.
{
  let product = {
    name: "Smart TV",
    specifications: {
      screen: "55 inches",
      resolution: "4K",
      connectivity: { wifi: true, bluetooth: true }
    }
  };
  let {
    name,
    specifications: {
      screen,
      resolution,
      connectivity: { wifi, bluetooth }
    }
  } = product;
  console.log(name, screen, resolution, wifi, bluetooth);
}

// 7.
{
  let college = {
    collegeName: "ABC College",
    department: { departmentName: "Computer Science", hod: "Dr. Patel" },
    contact: { email: "info@abccollege.edu", phone: "9876543210" }
  };
  let {
    collegeName,
    department: { departmentName, hod },
    contact: { email, phone }
  } = college;
  console.log(collegeName, departmentName, hod, email, phone);
}

// ============================================================
// 10. DESTRUCTURING IN FUNCTION PARAMETERS
// ============================================================

// 1. Function parameter destructuring extracts object properties directly
// in the parameter list. It avoids repeatedly writing object.property.

// 2. Output: Ishita lives in Mumbai
{
  function display({ name, city }) {
    console.log(`${name} lives in ${city}`);
  }
  display({ name: "Ishita", city: "Mumbai" });
}

// 3. The function expects one object, not two separate arguments.
{
  function showProduct({ name, price }) {
    console.log(name);
    console.log(price);
  }
  showProduct({ name: "Laptop", price: 50000 });
}

// 4.
{
  function showEmployee({ name, department, salary }) {
    console.log("Name:", name);
    console.log("Department:", department);
    console.log("Salary:", salary);
  }
  showEmployee({ name: "Rohan", department: "Sales", salary: 35000 });
}

// 5.
{
  function displayBook({ title, author, price }) {
    console.log(`Book: ${title}, Author: ${author}, Price: ₹${price}`);
  }
  displayBook({ title: "Wings of Fire", author: "A. P. J. Abdul Kalam", price: 250 });
}

// 6. Final bill = price × quantity − discount.
{
  function calculateBill({ price, quantity, discount }) {
    let finalBill = price * quantity - discount;
    console.log("Final bill:", finalBill);
    return finalBill;
  }
  calculateBill({ price: 500, quantity: 3, discount: 100 }); // 1400
}

// 7. Nested destructuring directly in function parameters.
{
  function displayStudent({
    name,
    branch,
    address: { city, state }
  }) {
    console.log("Name:", name);
    console.log("Branch:", branch);
    console.log("City:", city);
    console.log("State:", state);
  }

  displayStudent({
    name: "Priya",
    branch: "Computer Science",
    address: { city: "Ahmedabad", state: "Gujarat" }
  });
}
```

