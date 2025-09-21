function welcome(message, like) {
  return `Hellow, ${this.name}, ${message}. i like ${like}`;
}

const person1 = {
  name: "Meganathan",
};
// is used to method sharing and let you set the value of "this",
// it invoke the fn immediately and
// can pass argument individually
console.log(welcome.call(person1, "welcome", "nothing"));

// same as call, can pass arguments as an array
console.log(welcome.apply(person1, ["welcome", "nothings"]));

// return a new funtion with this permantely bound and didnt invoke immedietley
const newWelcome = welcome.bind(person1, "welcome", "apple");
const newWelcome2 = welcome.bind(person1);
console.log(newWelcome());
console.log(newWelcome2("welcome", "apple"));
