Function.prototype.myCall = function (context = {}, ...args) {
  const parentFunction = this;
  if (typeof parentFunction !== "function") {
    throw Error(parentFunction, "Not a function");
  }

  context.fn = parentFunction;
  context.fn(...args);
};

// donest mutate the context
Function.prototype.myApply = function (context = {}, args = []) {
  const parentFunction = this;
  if (typeof parentFunction !== "function") {
    throw Error(this, "Not a function");
  }
  if (!Array.isArray(args)) {
    throw Error(args, "Not a array");
  }
  return parentFunction.call(context, ...args);
};
// mutate the context and leave junck fn
Function.prototype.myApply = function (context = {}, args = []) {
  const parentFunction = this;
  if (typeof parentFunction !== "function") {
    throw Error(this, "Not a function");
  }
  if (!Array.isArray(args)) {
    throw Error(this, "Not a array");
  }
  context.fn = parentFunction;
  context.fn(...args);
};

Function.prototype.myBind = function (context = {}, ...args) {
  if (typeof this !== "function") {
    throw Error(this, "Not a function");
  }
  context.fn = this;
  return function (...newArgs) {
    return context.fn(...args, ...newArgs);
  };
};
const person = {
  name: "megan",
};

function displayName(like) {
  console.log("My name is", this.name, "I like", like);
}

// displayName.call(person, "apple");
displayName.myCall(person, "apple");
displayName.myApply(person, ["apple"]);
const newFn = displayName.myBind(person, "apple");
newFn();
