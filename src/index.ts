// Soal 1
function greet(name: string, age: number): string {
  return `Hello ${name}, ${age} years old`;
}

console.log(greet("Eka", 24));


// Soal 2
const calculateTax = (price:number, tax:number):number => {

  return price + (price * tax / 100);
}

console.log(calculateTax(100000, 10));


// Soal 3
type AuthCheck = (password: string) => boolean;


const checkPass: AuthCheck = (password) => password === "rahasia";

console.log(checkPass("rahasia"));


// Soal 4
type ApiResponse = {
  success: boolean;
  data?: string;
  error?: string;
}

let response: ApiResponse = {
  success: true,
  data: "Semua data kelamin mu ada disini!",
  error: "belum ada error sih"
}

function handleResponse(res: ApiResponse):string {
  return (res.success === true) ? "Success!" + res.data : "Error!" + res.error
}

console.log(handleResponse(response));



// Soal 5
function logActivity(activity: string):void {
  console.log(activity);
}

function fatalError(message: string): never {
  throw new Error(message)
}
