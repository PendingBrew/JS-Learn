// Latihan 1
type Car = {
  brand: string;
  year: number;
}

let car:Car = {
  brand: "Toyota",
  year: 1942
}

// latihan 2
type Account ={
  username:string,
  password:string,
  bio?: string,
}

let account:Account = {
  username: "Cecep Ganteng",
  password: "lalaland"
  // bio ga isi karena optional
}


// latihan 3
type Transactions = {
  readonly id: number;
  amount: number;
  status: string;
}

let transaction: Transactions = {
  id: 21330,
  amount: 23400,
  status: "Aman"
}

// transaction.id = 4000;


// Latihan 4
type Profiles = {
  name: string;
  age: number;
  address: {
    city: string;
    country: string;
  }
}


let profile: Profiles ={
  name: "Cecep Ganteng",
  age: 32,
  address: {
    city: "Pasuruan",
    country: "Indog"
  }
}



// Latihan 5 gaperlu buat karena latihan 1 s/d 4 pake type alias semua
