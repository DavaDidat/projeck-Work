const express = require("express");
const path = require("path");
const app = express();
const PORT = 3001;

// Menyediakan file statis (HTML, CSS, JS) dari folder 'public' dan 'src'
app.use(express.static(path.join(__dirname, "public")));
app.use("/src", express.static(path.join(__dirname, "src")));

// Route utama untuk membuka index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`📁 Melayani file dari: ${__dirname}`);
});
