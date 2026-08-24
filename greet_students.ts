function greetStudents(names: string[], minLength: number): void {
  for (let name of names) {
    if (name.length >= minLength) {
      console.log(`Hello, ${name}! Your name is long enough.`);
    } 
    else {
      console.log(`Hello, ${name}!`);
    }
  }
}

let students = ["Alice", "Bob", "Charlie", "David"];
greetStudents(students, 5);
