// Test-only: hardcoded user, plain-text password
const users = [{ username: "admin", password: "1234" }];

function login(username, password) {
  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  return user
    ? { success: true, message: "Login successful" }
    : { success: false, message: "Invalid username or password" };
}

module.exports = { login };