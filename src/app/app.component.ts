import { Component } from '@angular/core';
import { IBook, ICity, IEmployee, IFlower, IProduct, Istd } from './components/models/students';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'ngFor Examples';
  skills: Array<string> = ["HTML", "CSS", "ANGULAR","NODE.JS","JAVASCRIPT"];

  ratings: Array<number> = [354, 55, 233, 354, 655];

  backendSkills: string[] = ["NODE.JS", "EXPRESS", "REST API", "JWT", "MONGODB"];

databaseSkills: string[] = ["MYSQL", "POSTGRESQL", "MONGODB", "FIREBASE", "REDIS"];

angularConcepts: string[] = ["COMPONENTS", "SERVICES", "ROUTING", "RXJS", "FORMS"];

javascriptConcepts: string[] = ["CLOSURES", "PROMISES", "ASYNC/AWAIT", "HOISTING", "EVENT LOOP"];

tools: string[] = ["GIT", "GITHUB", "NPM", "VS CODE", "POSTMAN"];

testingSkills: string[] = ["JASMINE", "KARMA", "JEST", "CYPRESS", "UNIT TESTING"];



stdArr : Array<Istd> = [
{
  fname: "john",
  lname : "Doe",
  email : "jd2GMAIL.COM",
  contact :"3746294739",
  stdid: "123"
},
{
  fname: "Alice",
  lname: "Smith",
  email: "alice.smith@gmail.com",
  contact: "9876543210",
  stdid: "124"
},
{
  fname: "Robert",
  lname: "Brown",
  email: "robert.brown@gmail.com",
  contact: "9123456780",
  stdid: "125"
},
{
  fname: "Emily",
  lname: "Johnson",
  email: "emily.johnson@gmail.com",
  contact: "9988776655",
  stdid: "126"
},
{
  fname: "Michael",
  lname: "Taylor",
  email: "michael.taylor@gmail.com",
  contact: "9012345678",
  stdid: "127"
}

]

flowerArr: Array<IFlower> = [
  { name: "Rose", color: "Red", price: 20, flowerId: "F1" },
  { name: "Lotus", color: "Pink", price: 50, flowerId: "F2" },
  { name: "Lily", color: "White", price: 30, flowerId: "F3" },
  { name: "Sunflower", color: "Yellow", price: 25, flowerId: "F4" }
];


employeeArr: IEmployee[] = [
  { empId: "E1", name: "Amit", department: "IT", salary: 50000, email: "amit@gmail.com" },
  { empId: "E2", name: "Neha", department: "HR", salary: 45000, email: "neha@gmail.com" },
  { empId: "E3", name: "Rahul", department: "Finance", salary: 60000, email: "rahul@gmail.com" }
];

productArr: Array<IProduct> = [
  { productId: "P1", name: "Laptop", price: 55000, category: "Electronics", stock: 10 },
  { productId: "P2", name: "Mobile", price: 20000, category: "Electronics", stock: 25 },
  { productId: "P3", name: "Headphones", price: 3000, category: "Accessories", stock: 40 }
];

bookArr: IBook[] = [
  { bookId: "B1", title: "Clean Code", author: "Robert Martin", price: 600, genre: "Programming" },
  { bookId: "B2", title: "Atomic Habits", author: "James Clear", price: 450, genre: "Self Help" },
  { bookId: "B3", title: "Ikigai", author: "Hector Garcia", price: 350, genre: "Motivation" }
];

cityArr: Array<ICity> = [
  { cityId: "C1", name: "Mumbai", state: "Maharashtra", population: 20000000, famousFor: "Bollywood" },
  { cityId: "C2", name: "Pune", state: "Maharashtra", population: 7000000, famousFor: "IT Hub" },
  { cityId: "C3", name: "Jaipur", state: "Rajasthan", population: 4000000, famousFor: "Heritage" }
];
}


