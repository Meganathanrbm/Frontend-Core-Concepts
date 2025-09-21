const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

let data = "initial";
let waitingClients = [];

app.get("/getData", (req, res) => {
  if (data !== req.query.lastdata) {
    res.send({ data });
  } else {
    waitingClients.push(res);
  }
});

app.get("/updateData", (req, res) => {
  data = req.query.data;
  while (waitingClients.length > 0) {
    const clientRes = waitingClients.pop();
    clientRes.send({ data });
  }
  res.send("Updated");
});

const port = process.env.PORT || 5011;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
