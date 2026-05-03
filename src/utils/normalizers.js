export function normalizeText(value) {
  return String(value ?? "").trim().replace(/\s+/g, " ");
}

function normalizeNumberInput(value) {
  if (value === "" || value === null || value === undefined) {
    return "";
  }

  return Number(value);
}

export function createStudentId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `student-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function normalizeStudent(student) {
  return {
    ...student,
    carnet: normalizeText(student.carnet).toUpperCase(),
    correoInstitucional: normalizeText(student.correoInstitucional).toLowerCase(),
    nombres: normalizeText(student.nombres),
    apellidos: normalizeText(student.apellidos),
    telefono: normalizeText(student.telefono),
    encargado: normalizeText(student.encargado),
    direccion: normalizeText(student.direccion),
    carrera: normalizeText(student.carrera),
    ciclo: normalizeText(student.ciclo),
    estado: normalizeText(student.estado),
    ubicacionTexto: normalizeText(student.ubicacionTexto),
    edad: normalizeNumberInput(student.edad),
    promedio: normalizeNumberInput(student.promedio),
    latitud: normalizeNumberInput(student.latitud),
    longitud: normalizeNumberInput(student.longitud),
  };
}
