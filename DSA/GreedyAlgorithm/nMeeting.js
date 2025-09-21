function DataObj(start, end, pos) {
  this.start = start;
  this.end = end;
  this.pos = pos;
}

function maxMeetings(start, end) {
  let arr = [];
  for (let i = 0; i < start.length; i++) {
    let newInstance = new DataObj(start[i], end[i], i + 1);
    arr.push(newInstance);
  }
  arr = arr.sort((a, b) => a.end - b.end);
  let max = 1;
  let last = arr[0].end;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i].start > last) {
      max++;
      last = arr[i].end;
    }
  }
  return max;
}

let Start = [10, 12, 20],
  End = [20, 25, 30];

maxMeetings(Start, End);
