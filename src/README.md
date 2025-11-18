1. Differences Between Interfaces and Types in TypeScript

In TypeScript, both interface and type are used to define the structure of an object. However, there are some important differences:
1.Declaration Merging
 #Interface: If you declare the same interface multiple times,TypeScript merges their properties.
 #Type: You cannot declare the same type twice; it will give an error.
2.Use Cases
 #Interface: Usually used to define class structures and can be extended.
 #Type: Usually used to define unions, intersections, primitive types, or complex types.
Example:
interface Person {
  name: string;
  age: number;
}
type ID = string | number;

2.Use of keyof in TypeScript

The keyof keyword is used to get all the keys (property names) of a type.
It helps make code type-safe when working with objects.
Example:
interface User {
  id: number;
  name: string;
  email: string;
}

type UserKeys = keyof User; 
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user: User = { id: 1, name: "Rakib", email: "rakib@example.com" };
const userName = getProperty(user, "name"); 

3.Difference Between any, unknown, and never in TypeScript

1.any
 #any can hold any type of value.
 #TypeScript does not check the type when using any.
 #Use with caution, because you lose type safety.
Example:
let value: any;
value = 5;
value = "hello";
value = true;

2.unknown
 #unknown can also hold any type, but you cannot use it directly without checking the type first.
 #Safer than any because TypeScript forces you to check the type.

Example:
let value: unknown;
value = 5;
value = "hello";
if (typeof value === "string") {
  console.log(value.toUpperCase()); 
}

3.never
 #never represents values that never occur.
 #Usually used for functions that throw errors or infinite loops.

Example:
function throwError(message: string): never {
  throw new Error(message);
}
function infiniteLoop(): never {
  while(true) {}
}

4.Enums in TypeScript
Enums are used to create named constants.
They make code clearer and safer.

1. Numeric Enum
example:
enum Direction {
  Up, Down, Left, Right
}
let move: Direction = Direction.Up; 

2. String Enum
example:
enum Status {
  Active = "ACTIVE",
  Pending = "PENDING",
  Disabled = "DISABLED"
}
let userStatus: Status = Status.Active; 

5.Provide an example of using union and intersection types in TypeScript

1.Union Types
 #Union (|) allows a variable to be one of multiple types.
Example:
let value: string | number;
value = "hello";
value = 42;

2.Intersection Types
 #Intersection (&) combines multiple types into one.
 #The variable must have all properties from the types.

Example:
interface Person {
  name: string;
}

interface Employee {
  id: number;
}

type Staff = Person & Employee;

const staffMember: Staff = {
  name: "Rakib",
  id: 101
};


