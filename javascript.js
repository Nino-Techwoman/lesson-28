
// დავალება 1:

class BankAccount {
  constructor(accountHolder) {
      this.accountHolder = accountHolder; 
      this.balance = 0; 
  }
  deposit(amount) {
      if (amount > 0) {
          this.balance += amount;
          console.log(`Success: Deposited $${amount}. New balance: $${this.balance}`);
      } else {
          console.log("Error: Deposit amount must be positive.");
      }
  }

 
  withdraw(amount) {
      if (amount > this.balance) {
          console.log(`Denied: Your current balance is $${this.balance}`);
      } else if (amount <= 0) {
          console.log("Error");
      } else {
          this.balance -= amount;
          console.log(`Success: Withdrew $${amount}. Balance is $${this.balance}`);
      }
  }

  getBalance() {
      return `Account: ${this.accountHolder}  Balance: $${this.balance}`;
  }
}


const myAccount = new BankAccount("John Doe");


myAccount.deposit(500);      
myAccount.withdraw(200);    
myAccount.withdraw(400);     
myAccount.deposit(150);      


console.log("---------");
console.log(myAccount.getBalance());




// დავალება 2:

class Book {
  constructor(title, author, pages) {
      this.title = title;
      this.author = author;
      this.pages = pages;
      this.isRead = false;
  }

  read() {
      this.isRead = true;
      console.log(`You have finished reading "${this.title}".`);
  }

  
  getInfo() {
      
      const status = this.isRead ? "Read" : "Not read yet";
      return `Title: ${this.title}, Author: ${this.author}, Pages: ${this.pages}, Status: ${status}`;
  }
}


const book1 = new Book("Mary Poppins", "P. L. Travers", 206);
const book2 = new Book("The Adventures of Tom Sawyer", "Mark Twain", 274);

book1.read();

console.log("------");
console.log(book1.getInfo());
console.log(book2.getInfo());



// დავალება 3:


class Pet {
  constructor(name, type) {
      this.name = name;
      this.type = type;
      this.energy = 100; 
      this.hunger = 0;   
  }


  play() {
      console.log(`${this.name} is playing...`);
      this.energy = Math.max(0, this.energy - 20);
      this.hunger = Math.min(100, this.hunger + 15);
  }

 
  eat() {
      console.log(`${this.name} is eating...`);
      this.hunger = Math.max(0, this.hunger - 30);
      this.energy = Math.min(100, this.energy + 10);
  }

  
  sleep() {
      console.log(`${this.name} is sleeping...`);
      this.energy = Math.min(100, this.energy + 50);
  }

  
  getStatus() {
      return `Name: ${this.name}  Type: ${this.type}  Energy: ${this.energy}%  Hunger: ${this.hunger}%`;
  }
}

const myPet = new Pet("Junior", "Dog");


myPet.play();  
myPet.play();  
myPet.eat();   
myPet.sleep(); 


console.log("---");
console.log(myPet.getStatus());