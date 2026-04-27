const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;
const FILE = "./users.json";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// read function
const getUsers = () => {
  const data = fs.readFileSync(FILE, "utf-8");
  return JSON.parse(data);
};

// write function
const saveUsers = (users) => {
  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
};

// GET
app.get("/", (req, res) => {
  const users = getUsers();
  res.json(users);
});

// POST
app.post("/post", (req, res) => {
  const users = getUsers();
  const newUser = req.body;

  const userWithId = { ...newUser, id: users.length + 1 };
  users.push(userWithId);

  saveUsers(users);

  res.json({ message: "User added", user: userWithId });
});

// DELETE ✅ fixed
app.delete("/delete/:id", (req, res) => {
  const users = getUsers();
  const id = Number(req.params.id);

  const newUsers = users.filter(user => user.id !== id);

  saveUsers(newUsers);

  res.json({ message: "User deleted" });
});

app.listen(PORT, () => console.log("Server running on port " + PORT));