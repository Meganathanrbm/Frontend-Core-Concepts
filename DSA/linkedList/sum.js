var sum = function (l1, l2) {
  let dummy = { val: null };
  let carry = 0;
  let total = "";
  while (l1 != null && l2 != null) {
    let sum = Number(l1.val) + Number(l2.val) + carry;
    carry = 0;
    l1 = l1.next;
    l2 = l2.next;
    if (sum > 9) {
      carry = Math.floor(sum / 10);
      sum = sum % 10;
    }
    console.log(sum, carry, total);
    total = total + sum;
  }
  console.log(total + carry);
};

const node1 = {
  val: 2,
};
const node2 = {
  val: 2,
};
const node3 = {
  val: 3,
};
const node4 = {
  val: 4,
};
const node42 = {
  val: 4,
};
const node5 = {
  val: 5,
};
const node6 = {
  val: 6,
};
const node7 = {
  val: 7,
};
const node8 = {
  val: 8,
};
const node0 = {
  val: 0,
};
node5.next = node6;
node6.next = node4;

node2.next = node42;
node42.next = node3;

const l1 = node5; //564
const l2 = node2; //243

console.log(sum(l1, l2));
