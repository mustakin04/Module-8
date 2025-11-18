const  formatValue=(value:string|number|boolean)=>{
    if(typeof value==="string"){
        return value.toUpperCase()
    }
    if(typeof value==="number"){
        return value*10
    }
    if(typeof value==="boolean")
    {
        return value ===true ? false:true
    }
    return value;
}

    


function getLength(value: string | any[]): number {
  if (typeof value === "string") {
    return value.length;
  }

  if (Array.isArray(value)) {
    return value.length;
  }
}


class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}


//problem-4
function filterByRating(items: { title: string; rating: number }[]) {
  const books = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];

    if (item && item.rating >= 4) {
      books.push(item);
    }
  }

  return books;
}

// prblem:-5
const filterActiveUsers=<T extends {isActive:boolean}>(users:T[])=>{
     return users.filter((user)=>user.isActive===true)
      
}

//problem-6
interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (book: Book): string => {
  const availability = book.isAvailable ? "Yes" : "No";
  return `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`;
};

//problem-7
function getUniqueValues<T extends string | number>(arr1: T[], arr2: T[]): T[] {
  return [...new Set([...arr1, ...arr2])];
}

// problem-8
function calculateTotalPrice<T extends { price: number; quantity: number; discount?: number }>(
  products: T[]
): number {
  return products
    .map(product => {
      const total = product.price * product.quantity;
      const discountAmount = product.discount ? (total * product.discount) / 100 : 0;
      return total - discountAmount;
    })
    .reduce((sum, current) => sum + current, 0);
}



