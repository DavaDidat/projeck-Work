// tests/User.test.js
import User from "./src/models/User.js";

describe("User Model Test", () => {
  test("Harus bisa membuat user baru dengan data valid", () => {
    const userData = {
      username: "testuser",
      email: "test@mail.com",
      fullName: "Test User",
    };
    const user = new User(userData.username, userData.email, userData.fullName);

    expect(user.username).toBe("testuser");
    expect(user.email).toBe("test@mail.com");
  });

  test("Harus melempar error jika email tidak valid", () => {
    expect(() => {
      new User("user", "email-salah", "Name");
    }).toThrow();
  });

  test("Harus bisa update profil dan preferensi user", () => {
    const user = new User("dava", "dava@mail.com", "Dava");

    // Menutup baris 77-84 (Update Profile)
    user.updateProfile("Dava New", "new@mail.com");
    expect(user.fullName).toBe("Dava New");
    expect(user.email).toBe("new@mail.com");

    // Menutup baris 112-119 (Preferences)
    user.updatePreferences({ theme: "dark", language: "id" });
    expect(user.preferences.theme).toBe("dark");

    // Menutup baris 137 (Last Login)
    user.recordLogin();
    expect(user.lastLoginAt).not.toBeNull();
  });
});
