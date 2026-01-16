/**
 * @jest-environment jsdom
 */
import UserRepository from "./src/repositories/UserRepository.js";
import User from "./src/models/User.js";

describe("UserRepository Integration Test", () => {
  let repository;
  let mockStorageManager;

  beforeEach(() => {
    // Simulasi storageManager karena Repository Anda membutuhkannya
    mockStorageManager = {
      load: jest.fn().mockReturnValue([]),
      save: jest.fn(),
    };

    // Masukkan mockStorageManager ke dalam constructor
    repository = new UserRepository(mockStorageManager);
  });

  test("Harus bisa membuat user baru melalui repository", () => {
    const userData = {
      username: "tester",
      email: "test@mail.com",
      fullName: "Si Pengetes",
    };

    // Gunakan fungsi "create" (sesuai nama fungsi di file Anda)
    const user = repository.create(userData);

    expect(user.username).toBe("tester");
    expect(repository.findByUsername("tester")).not.toBeNull();

    // Memastikan data diteruskan ke storage manager
    expect(mockStorageManager.save).toHaveBeenCalled();
  });

  test("Harus bisa mengupdate, mencari, dan menghapus user", () => {
    // 1. Setup User
    const userData = {
      username: "dava",
      email: "dav@mail.com",
      fullName: "dava",
    };
    const user = repository.create(userData);

    // 2. Tes Search (Menutup baris 256-267)
    const searchResult = repository.search("dava");
    expect(searchResult.length).toBeGreaterThan(0);

    // 3. Tes Update (Menutup baris 107-150)
    repository.update(user.id, { fullName: "dava Updated", isActive: false });
    expect(repository.findById(user.id).fullName).toBe("dava Updated");
    expect(repository.findById(user.id).isActive).toBe(false);

    // 4. Tes Get Stats (Menutup baris 267-276)
    const stats = repository.getStats();
    expect(stats.total).toBe(1);

    // 5. Tes Delete & Hard Delete (Menutup baris 235-250)
    repository.delete(user.id); // Soft delete
    expect(repository.findById(user.id).isActive).toBe(false);

    repository.hardDelete(user.id); // Permanent
    expect(repository.findById(user.id)).toBeNull();
  });

  test("Harus mengetes fungsi statistik dan pencarian kompleks", () => {
    // Buat beberapa user untuk statistik (menutup baris 267-276)
    repository.create({
      username: "dav",
      email: "123@mail.com",
      fullName: "da",
    });
    const user2 = repository.create({
      username: "yu",
      email: "yu@mail.com",
      fullName: "yuu",
    });

    // Deaktivasi satu user untuk ngetes statistik active/inactive
    repository.update(user2.id, { isActive: false });

    const stats = repository.getStats();
    expect(stats.total).toBe(2);
    expect(stats.inactive).toBe(1);

    // Tes pencarian berdasarkan email (menutup baris 256-267)
    const searchEmail = repository.search("yu@mail.com");
    expect(searchEmail.length).toBe(1);

    // Tes findActive (menutup baris 100-105)
    const activeUsers = repository.findActive();
    expect(activeUsers.length).toBe(1);
  });
});
