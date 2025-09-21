import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.static("public"));
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "defalt-src 'self' ;" +
      "script-src 'self' http://www.unsecure.com;" +
      "img-src 'self';"
  );
  next();
});
app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "./public/home.html"))
);

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server is running!", PORT);
});
