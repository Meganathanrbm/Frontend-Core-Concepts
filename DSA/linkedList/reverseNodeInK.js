const getGroupEnd = (head, k) => {
  while (head && k > 1) {
    head = head.next;
    k--;
  }
  return head;
};

const reverse = (head, stop) => {
  const prev = stop;
  while (head != stop) {
    let next = head.next;
    head.next = prev;
    prev = head;
    head = next;
  }
  return prev;
};
var reverseKGroup = function (head, k) {
  let dummy = null;
  dummy.next = head;
  let prevGroupTail = dummy;
  while (head != null) {
    let groupStart = head;
    let groupEnd = getGroupEnd(head, k);
    if (!groupEnd) break;

    prevGroupTail.next = reverse(groupStart, groupEnd.next);
    prevGroupTail = groupStart;
    head = prevGroupTail.next;
  }
  return dummy.next;
};
const node1 = {
  val: 1,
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
const node5 = {
  val: 5,
};
const node6 = {
  val: 6,
};
node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node5;
node5.next = null;
// node6.next = null;

console.log(reverseKGroup(node1, 2));
