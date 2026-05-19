const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'data.json');

function load() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ users: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

const db = {
  findUserByEmail(email) {
    return load().users.find(u => u.email === email) || null;
  },
  findUserByUsername(username) {
    return load().users.find(u => u.username === username) || null;
  },
  findUserById(id) {
    return load().users.find(u => u.id === id) || null;
  },
  createUser({ username, email, password }) {
    const data = load();
    const user = {
      id: Date.now(),
      username,
      email,
      password,
      created_at: new Date().toISOString(),
    };
    data.users.push(user);
    save(data);
    return user;
  },
};

module.exports = db;
