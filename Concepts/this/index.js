// "use strict";

// global space
console.log(this);

// inside a function
function a() {
  console.log(this);
}
a();

let obj = {
  name: "name",
  b: function () {
    console.log(this);
  },
};
console.log("this inside object");
obj.b();

let obj2 = {
  name: "nathan",
  b: () => {
    console.log(this);
  },
};
console.log("this inside arrow funciton ");
obj2.b();
let obj3 = {
  name: "nathan",
  b: function () {
    const y = () => {
      console.log(this);
    };
    y();
  },
};
console.log("this inside nexted arrow funciton ");
obj3.b();


