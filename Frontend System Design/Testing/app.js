const users = [
  { name: "mega", age: 16 },
  { name: "nathan", age: 26 },
  { name: "susresh", age: 60 },
  { name: "kiran", age: 6 },
  { name: "mikasa", age: 21 },
  { name: "venish", age: 24 },
];

function sortingAge() {
  const data = users.sort((a, b) => a.age - b.age);
  return data;
}

console.log(sortingAge());

module.exports = sortingAge;
