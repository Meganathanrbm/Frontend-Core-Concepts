const sortingAge = require("./app");

test("Testing if the first user is kiran after sorting", () => {
  const sortedData = sortingAge();
  expect(sortedData[0].name).toBe("kiran");
});
test("Testing if the sorted data is not undefiend ", () => {
  const sortedData = sortingAge();
  expect(sortedData).not.toBe(undefined);
});
