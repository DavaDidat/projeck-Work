import EnhancedTask from "./src/models/EnhancedTask.js";

describe("EnhancedTask Model - Comprehensive Test", () => {
  // 1. Tes Validasi Input (Menutup baris 15-25)
  test("Harus error jika judul atau owner kosong", () => {
    expect(() => new EnhancedTask("", "Desc", "user1")).toThrow(
      "Judul task wajib diisi"
    );
    expect(() => new EnhancedTask("Judul", "Desc", "")).toThrow(
      "Owner ID wajib diisi"
    );
  });

  // 2. Tes Kategori & Priority (Menutup baris 58-73 & 79-100)
  test("Harus memvalidasi kategori dan priority dengan benar", () => {
    const task = new EnhancedTask("Judul", "Desc", "user1", {
      category: "work",
      priority: "high",
    });
    expect(task.category).toBe("work");
    expect(task.priority).toBe("high");

    // Tes error jika kategori ngasal
    expect(() => {
      new EnhancedTask("J", "D", "u1", { category: "ngasal" });
    }).toThrow("Kategori tidak valid");
  });

  // 3. Tes Status & Update (Menutup baris 114-150)
  test("Harus bisa update status dan merekam waktu selesai", () => {
    const task = new EnhancedTask("Judul", "Desc", "user1");

    task.updateStatus("completed");
    expect(task.status).toBe("completed");
    expect(task.isCompleted).toBe(true);
    expect(task.completedAt).not.toBeNull();
  });

  // 4. Tes Tag & Time Tracking (Menutup baris 160-200)
  test("Harus bisa mengelola tag dan jam kerja", () => {
    const task = new EnhancedTask("Judul", "Desc", "user1");

    task.addTag("urgent");
    expect(task.tags).toContain("urgent");

    task.addTimeSpent(2);
    expect(task.actualHours).toBe(2);
  });

  // 5. Tes Overdue & DaysUntil (Menutup baris 306-320)
  test("Harus menghitung overdue dan sisa hari", () => {
    const besok = new Date();
    besok.setDate(besok.getDate() + 2);

    const task = new EnhancedTask("Judul", "Desc", "user1", {
      dueDate: besok.toISOString(),
    });

    expect(task.isOverdue).toBe(false);
    expect(task.daysUntilDue).toBeGreaterThan(0);
  });
});

// 6. Tes JSON Serialization (Menutup baris 246-276)
test("Harus bisa konversi ke JSON dan balik lagi (fromJSON)", () => {
  const task = new EnhancedTask("Tes JSON", "Desc", "user123");
  const json = task.toJSON();

  expect(json.title).toBe("Tes JSON");

  // Tes Static Method fromJSON
  const restoredTask = EnhancedTask.fromJSON(json);
  expect(restoredTask.title).toBe("Tes JSON");
  expect(restoredTask.id).toBe(task.id);
});

// 7. Tes Helper & Update (Menutup baris 150-180)
test("Harus bisa update title, description, dan category", () => {
  const task = new EnhancedTask("Judul Lama", "Desc", "user1");

  task.updateTitle("Judul Baru");
  task.updateDescription("Desc Baru");
  task.updateCategory("study");

  expect(task.title).toBe("Judul Baru");
  expect(task.description).toBe("Desc Baru");
  expect(task.category).toBe("study");
});

// 8. Tes Error Handling Tambahan (Menutup baris 190-230)
test("Harus error jika update dengan data tidak valid", () => {
  const task = new EnhancedTask("Judul", "Desc", "user1");
  expect(() => task.updateTitle("")).toThrow();
  expect(() => task.updatePriority("invalid")).toThrow();
  expect(() => task.updateStatus("invalid")).toThrow();
});

test("Harus mengetes logika sisa hari dan status penyelesaian", () => {
  const task = new EnhancedTask("Deadline", "Desc", "user1");

  // Tes jika dueDate tidak ada (menutup baris 306-310)
  expect(task.daysUntilDue).toBeNull();

  // Tes persentase progres (menutup baris 315-320)
  task.setEstimatedHours(10);
  task.addTimeSpent(5);
  expect(task.progressPercentage).toBe(50);

  // Tes catatan/notes (menutup baris 210-220)
  task.addNote("Catatan penting");
  expect(task.notes.length).toBe(1);
});
