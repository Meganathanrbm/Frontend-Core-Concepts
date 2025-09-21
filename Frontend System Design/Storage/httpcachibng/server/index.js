import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use((req, res, next) => {
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.setHeader("expires", "Sun, 06 Jul 2025 19:11:55 GMT");
  next();
});
app.use(express.static("public"));
app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "./public/home.html"), {
    cacheControl: false,
  })
);

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server is running!", PORT);
});
