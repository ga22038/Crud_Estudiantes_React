import { normalizeText } from "./normalizers.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-\s]{8,16}$/;

export function validateStudent(student, students, currentId = null) {
  const errors = {};
  const carnet = normalizeText(student.carnet).toUpperCase();
  const correo = normalizeText(student.correoInstitucional).toLowerCase();
  const nombres = normalizeText(student.nombres);
  const apellidos = normalizeText(student.apellidos);
  const telefono = normalizeText(student.telefono);
  const encargado = normalizeText(student.encargado);
  const direccion = normalizeText(student.direccion);
  const carrera = normalizeText(student.carrera);
  const ciclo = normalizeText(student.ciclo);
  const estado = normalizeText(student.estado);
  const promedio = Number(student.promedio);
  const edad = Number(student.edad);

  if (!carnet) errors.carnet = "El carnet es obligatorio.";
  if (!correo) {
    errors.correoInstitucional = "El correo institucional es obligatorio.";
  } else if (!EMAIL_PATTERN.test(correo)) {
    errors.correoInstitucional = "Ingresa un correo valido.";
  }

  if (!nombres) errors.nombres = "Los nombres son obligatorios.";
  if (!apellidos) errors.apellidos = "Los apellidos son obligatorios.";

  if (!Number.isFinite(edad)) {
    errors.edad = "La edad es obligatoria.";
  } else if (edad < 15 || edad > 80) {
    errors.edad = "La edad debe estar entre 15 y 80.";
  }

  if (!telefono) {
    errors.telefono = "El telefono es obligatorio.";
  } else if (!PHONE_PATTERN.test(telefono)) {
    errors.telefono = "Usa un telefono valido de 8 a 16 caracteres.";
  }

  if (!encargado) errors.encargado = "El encargado es obligatorio.";
  if (!direccion) errors.direccion = "La direccion es obligatoria.";
  if (!carrera) errors.carrera = "Selecciona una carrera.";
  if (!ciclo) errors.ciclo = "Selecciona el ciclo.";

  if (!Number.isFinite(promedio)) {
    errors.promedio = "El promedio es obligatorio.";
  } else if (promedio < 0 || promedio > 10) {
    errors.promedio = "El promedio debe estar entre 0 y 10.";
  }

  if (!estado) errors.estado = "Selecciona un estado.";

  const duplicateStudent = students.find((candidate) => {
    return (
      String(candidate.carnet ?? "").trim().toUpperCase() === carnet &&
      candidate.id !== currentId
    );
  });

  if (duplicateStudent) {
    errors.carnet = "Ya existe un estudiante con este carnet.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
