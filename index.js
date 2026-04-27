const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const FILE = "./users.json";


const getUsers = () => {
  const data = fs.readFileSync(FILE, "utf-8");
  return JSON.parse(data);
};

const saveUsers = (users) => {
  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
};


app.get("/users", (req, res) => {
  const users = getUsers();
  res.json(users);
});


app.post("/users", (req, res) => {
  const users = getUsers();

  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    ...req.body,
  };

  users.push(newUser);
  saveUsers(users);

  res.status(201).json(newUser);
});

app.delete("/users/:id", (req, res) => {
  const users = getUsers();
  const id = parseInt(req.params.id);

  const newUsers = users.filter(u => u.id !== id);

  if (users.length === newUsers.length) {
    return res.status(404).json({ message: "User not found" });
  }

  saveUsers(newUsers);
  res.json({ message: "Deleted successfully" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});