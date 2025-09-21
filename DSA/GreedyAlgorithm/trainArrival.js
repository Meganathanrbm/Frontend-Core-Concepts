function ConstObj(start, end) {
  this.start = start;
  this.end = end;
}

function findPlatform(Arrival, Departure) {
  const trainsArr = [];
  for (let i = 0; i < Arrival.length; i++) {
    trainsArr.push(new ConstObj(Arrival[i], Departure[i]));
  }

  let lastDeparture = trainsArr[0].end;
  let station = [lastDeparture];
  for (let i = 1; i < trainsArr.length; i++) {
    if (station.every((train) => train >= trainsArr[i].start)) {
      station.push(trainsArr[i].end);
    } else {
      for (let j = 0; j < station.length; j++) {
        if (station[j] < trainsArr[i].start) {
          station[j] = trainsArr[i].end;
          break;
        }
      }
    }
  }
  return station.length;
}
let Arrival = [0900, 1100, 1235],
  Departure = [1000, 1200, 1240];

console.log(findPlatform(Arrival, Departure));
