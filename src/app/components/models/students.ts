export interface Istd{
    fname : string
    lname : string
    email : string
    contact : string
    stdid: string
}

export interface IFlower {
  name: string;
  color: string;
  price: number;
  flowerId: string;
}

export interface IEmployee {
  empId: string;
  name: string;
  department: string;
  salary: number;
  email: string;
}


export interface IProduct {
  productId: string;
  name: string;
  price: number;
  category: string;
  stock: number;
}

export interface IBook {
  bookId: string;
  title: string;
  author: string;
  price: number;
  genre: string;
}

export interface ICity {
  cityId: string;
  name: string;
  state: string;
  population: number;
  famousFor: string;
}
