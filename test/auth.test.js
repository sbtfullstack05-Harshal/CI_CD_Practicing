const { login } = require("../src/auth");

test("logs in with correct details", () => {
    expect(login("admin", "1234").success).toBe(true);
});

test("rejects wrong password", () => {
    expect(login("admin", "wrong").success).toBe(false);
});