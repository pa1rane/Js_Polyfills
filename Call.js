function myCall(thisArg, ...args) {
  thisArg = thisArg ?? globalThis;
  const uniqueKey = Symbol();
  thisArg[uniqueKey] = this;
  const result = thisArg[uniqueKey](...args);
  delete thisArg[uniqueKey];
  return result;
}

Function.prototype.myCall = myCall;

const obj = {
  name: "Pavan",
  age: 28,
};

function myFunc(city) {
  console.log(
    "Hi, I'am " + this.name + " I'am from " + city + " and my age is" + this.age
  );
}

myFunc.myCall(obj, "Pune");
