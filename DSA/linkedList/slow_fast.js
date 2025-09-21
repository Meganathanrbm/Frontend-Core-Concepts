var middleNode = function (head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
};

const node1 = {
  head: 1,
};
const node2 = {
  head: 2,
};
const node3 = {
  head: 3,
};
const node4 = {
  head: 4,
};
const node5 = {
  head: 5,
};
const node6 = {
  head: 6,
};
node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node5;
node5.next = node6;
node6.next = null;

console.log(middleNode(node1));
