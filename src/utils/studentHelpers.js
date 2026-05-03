export function getStudentCoordinates(student) {
  const latitude = Number(student?.latitud);
  const longitude = Number(student?.longitud);

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }

  return { lat: latitude, lng: longitude };
}

export function studentHasLocation(student) {
  return Boolean(String(student?.ubicacionTexto ?? "").trim()) || Boolean(getStudentCoordinates(student));
}

export function sortStudentsByDate(students) {
  return [...students].sort((left, right) => {
    return new Date(right.fechaRegistro).getTime() - new Date(left.fechaRegistro).getTime();
  });
}

export function applyStudentFilters(students, filters) {
  const searchTerm = String(filters.search ?? "").trim().toLowerCase();

  return students.filter((student) => {
    const matchesSearch =
      !searchTerm ||
      [student.carnet, student.nombres, student.apellidos, `${student.nombres} ${student.apellidos}`]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm);

    const matchesCareer = !filters.career || student.carrera === filters.career;
    const matchesStatus = !filters.status || student.estado === filters.status;

    return matchesSearch && matchesCareer && matchesStatus;
  });
}

export function findLatestLocatedStudent(students) {
  return sortStudentsByDate(students).find(studentHasLocation) ?? null;
}

export function formatDateTime(isoDate) {
  if (!isoDate) {
    return "Sin fecha";
  }

  return new Intl.DateTimeFormat("es-SV", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoDate));
}

export function computeMetricsFallback(students) {
  const summary = {
    total: students.length,
    porEstado: {},
    porCarrera: {},
    promedioGeneral: 0,
    mayoresEdad: 0,
    conUbicacion: 0,
  };

  let scores = 0;

  students.forEach((student) => {
    summary.porEstado[student.estado] = (summary.porEstado[student.estado] ?? 0) + 1;
    summary.porCarrera[student.carrera] = (summary.porCarrera[student.carrera] ?? 0) + 1;

    if (Number(student.edad) >= 18) {
      summary.mayoresEdad += 1;
    }

    if (studentHasLocation(student)) {
      summary.conUbicacion += 1;
    }

    scores += Number(student.promedio ?? 0);
  });

  summary.promedioGeneral = students.length ? scores / students.length : 0;
  return summary;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
