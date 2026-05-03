function hasLocation(student) {
  const latitude = Number(student?.latitud);
  const longitude = Number(student?.longitud);

  return (
    Boolean(String(student?.ubicacionTexto ?? "").trim()) ||
    (Number.isFinite(latitude) && Number.isFinite(longitude))
  );
}

self.onmessage = (event) => {
  const students = Array.isArray(event.data) ? event.data : [];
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

    if (hasLocation(student)) {
      summary.conUbicacion += 1;
    }

    scores += Number(student.promedio ?? 0);
  });

  summary.promedioGeneral = students.length ? scores / students.length : 0;
  self.postMessage(summary);
};
