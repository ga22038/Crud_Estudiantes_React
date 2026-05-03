import { useState } from "react";
import { DEMO_STUDENTS } from "../data/demoStudents.js";
import {
  getStudentsStorage,
  saveStudentsStorage,
} from "../services/storageService.js";
import { createStudentId, normalizeStudent } from "../utils/normalizers.js";
import { sortStudentsByDate } from "../utils/studentHelpers.js";

export function useStudents() {
  const [students, setStudents] = useState(() => sortStudentsByDate(getStudentsStorage()));

  function persistStudents(nextStudents) {
    const orderedStudents = sortStudentsByDate(nextStudents);

    if (!saveStudentsStorage(orderedStudents)) {
      throw new Error("No fue posible guardar los registros en localStorage.");
    }

    setStudents(orderedStudents);
    return orderedStudents;
  }

  function upsertStudent(student, editingId = null) {
    const existingStudent = students.find((candidate) => candidate.id === editingId);

    const studentToSave = {
      ...(existingStudent ?? {}),
      ...student,
      id: existingStudent?.id ?? createStudentId(),
      fechaRegistro: existingStudent?.fechaRegistro ?? new Date().toISOString(),
    };

    const nextStudents = existingStudent
      ? students.map((candidate) => (candidate.id === existingStudent.id ? studentToSave : candidate))
      : [studentToSave, ...students];

    persistStudents(nextStudents);
  }

  function deleteStudent(studentId) {
    persistStudents(students.filter((candidate) => candidate.id !== studentId));
  }

  function loadDemoStudents() {
    const studentsByCarnet = new Map(
      students.map((student) => [String(student.carnet).toUpperCase(), student])
    );

    DEMO_STUDENTS.forEach((student) => {
      const normalizedStudent = normalizeStudent({
        ...student,
        id: createStudentId(),
      });

      const existingStudent = studentsByCarnet.get(normalizedStudent.carnet);

      studentsByCarnet.set(normalizedStudent.carnet, {
        ...normalizedStudent,
        id: existingStudent?.id ?? normalizedStudent.id,
      });
    });

    persistStudents([...studentsByCarnet.values()]);
  }

  function clearStudents() {
    persistStudents([]);
  }

  return {
    students,
    upsertStudent,
    deleteStudent,
    loadDemoStudents,
    clearStudents,
  };
}
