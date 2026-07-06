function p1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise resolved! 1");
    }, 2000);
  });
}
function p2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise resolved! 2");
    }, 4000);
  });
}
async function testingPromise() {
  const val = await p1();
  console.log(val);
  const val2 = await p2();
  console.log(val2);
  console.log("end");
}

console.log("start");

testingPromise();
