import express from "express";

const app = express();

app.all("/", (req, res) => {
  console.log("request", req);
  console.log("response", res);
  res.send("Server is up!");
});

const PORT = 5111;
app.listen(PORT, () => {
  console.log("Server is running!", PORT);
});
