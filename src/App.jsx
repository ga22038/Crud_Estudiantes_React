import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { ConfigProvider, Modal, theme } from "antd";
import { CareerBreakdown } from "./components/dashboard/CareerBreakdown.jsx";
import { LatestLocationCard } from "./components/dashboard/LatestLocationCard.jsx";
import { MetricsCards } from "./components/dashboard/MetricsCards.jsx";
import { FeedbackStack } from "./components/feedback/FeedbackStack.jsx";
import { FilterBar } from "./components/filters/FilterBar.jsx";
import { AppShell } from "./components/layout/AppShell.jsx";
import { StudentMapPicker } from "./components/map/StudentMapPicker.jsx";
import { StudentsOverviewMap } from "./components/map/StudentsOverviewMap.jsx";
import { StudentModal } from "./components/students/StudentModal.jsx";
import { StudentTable } from "./components/students/StudentTable.jsx";
import { EMPTY_STUDENT_FORM } from "./constants/studentOptions.js";
import { useDraft } from "./hooks/useDraft.js";
import { useFilters } from "./hooks/useFilters.js";
import { useMetrics } from "./hooks/useMetrics.js";
import { useStudents } from "./hooks/useStudents.js";
import { normalizeStudent } from "./utils/normalizers.js";
import {
  applyStudentFilters,
  findLatestLocatedStudent,
  sortStudentsByDate,
} from "./utils/studentHelpers.js";
import { validateStudent } from "./utils/validators.js";

export function App() {
  const { students, upsertStudent, deleteStudent, loadDemoStudents, clearStudents } = useStudents();
  const { filters, updateFilter, resetFilters } = useFilters();
  const { draft, saveDraft, clearDraft } = useDraft();
  const [feedbacks, setFeedbacks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_STUDENT_FORM);
  const [formErrors, setFormErrors] = useState({});
  const deferredSearch = useDeferredValue(filters.search);

  const deferredFilters = useMemo(() => {
    return {
      ...filters,
      search: deferredSearch,
    };
  }, [deferredSearch, filters]);

  const filteredStudents = useMemo(() => {
    return applyStudentFilters(students, deferredFilters);
  }, [deferredFilters, students]);

  const metrics = useMetrics(filteredStudents);
  const latestLocatedStudent = useMemo(() => findLatestLocatedStudent(filteredStudents), [filteredStudents]);
  const careerOptions = useMemo(() => {
    const uniqueCareers = new Set(students.map((student) => student.carrera).filter(Boolean));
    return [...uniqueCareers].sort((left, right) => left.localeCompare(right));
  }, [students]);

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }

    saveDraft({
      mode: editingId ? "edit" : "create",
      studentId: editingId,
      values: formValues,
    });
  }, [editingId, formValues, isModalOpen, saveDraft]);

  function pushFeedback(tone, title, message) {
    const feedbackId = `${tone}-${Date.now()}-${Math.random().toString(16).slice(2)}`;

    setFeedbacks((currentFeedbacks) => [
      { id: feedbackId, tone, title, message },
      ...currentFeedbacks,
    ]);

    window.setTimeout(() => {
      setFeedbacks((currentFeedbacks) => currentFeedbacks.filter((item) => item.id !== feedbackId));
    }, 5000);
  }

  function dismissFeedback(feedbackId) {
    setFeedbacks((currentFeedbacks) => currentFeedbacks.filter((item) => item.id !== feedbackId));
  }

  function openCreateModal() {
    setEditingId(null);
    setFormErrors({});
    setFormValues(draft?.mode === "create" && draft?.values ? draft.values : EMPTY_STUDENT_FORM);
    setIsModalOpen(true);
  }

  function openEditModal(studentId) {
    const student = students.find((candidate) => candidate.id === studentId);

    if (!student) {
      pushFeedback("error", "Registro no encontrado", "No fue posible abrir el estudiante seleccionado.");
      return;
    }

    setEditingId(studentId);
    setFormErrors({});
    setFormValues(
      draft?.mode === "edit" && draft?.studentId === studentId && draft?.values ? draft.values : student
    );
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setFormErrors({});
  }

  function handleFormChange(name, value) {
    setFormErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  }

  function handleSubmitStudent() {
    const normalizedStudent = normalizeStudent(formValues);
    const validation = validateStudent(normalizedStudent, students, editingId);

    if (!validation.isValid) {
      setFormErrors(validation.errors);
      pushFeedback("warning", "Formulario incompleto", "Corrige los campos marcados antes de guardar.");
      return;
    }

    try {
      upsertStudent(normalizedStudent, editingId);
      clearDraft();
      setIsModalOpen(false);
      setEditingId(null);
      setFormValues(EMPTY_STUDENT_FORM);
      setFormErrors({});
      pushFeedback("success", "Registro guardado", "La informacion del estudiante fue guardada correctamente.");
    } catch (error) {
      console.error("Error al guardar el estudiante.", error);
      pushFeedback("error", "No fue posible guardar", "Ocurrio un problema al persistir la informacion.");
    }
  }

  function handleDeleteStudent(studentId) {
    const student = students.find((candidate) => candidate.id === studentId);

    if (!student) {
      pushFeedback("error", "Registro no encontrado", "No fue posible eliminar el estudiante.");
      return;
    }

    try {
      deleteStudent(studentId);

      if (draft?.studentId === studentId) {
        clearDraft();
      }

      pushFeedback("success", "Registro eliminado", "El estudiante fue retirado del listado.");
    } catch (error) {
      console.error("Error al eliminar el estudiante.", error);
      pushFeedback("error", "No fue posible eliminar", "Ocurrio un problema al borrar el registro.");
    }
  }

  function handleLoadDemo() {
    Modal.confirm({
      title: "Cargar datos de ejemplo",
      content: "Se agregaran o actualizaran los estudiantes demo por carnet.",
      okText: "Cargar demo",
      cancelText: "Cancelar",
      onOk() {
        try {
          loadDemoStudents();
          pushFeedback("success", "Datos de ejemplo listos", "La tabla fue poblada con estudiantes para la demo.");
        } catch (error) {
          console.error("Error al cargar demo.", error);
          pushFeedback("error", "No fue posible cargar la demo", "Ocurrio un problema al agregar los datos.");
        }
      },
    });
  }

  function handleClearStudents() {
    Modal.confirm({
      title: "Limpiar registros",
      content: "Se eliminaran todos los estudiantes guardados en este navegador.",
      okText: "Limpiar",
      okButtonProps: { danger: true },
      cancelText: "Cancelar",
      onOk() {
        try {
          clearStudents();
          resetFilters();
          clearDraft();
          setEditingId(null);
          setFormValues(EMPTY_STUDENT_FORM);
          setIsModalOpen(false);
          pushFeedback("success", "Registros eliminados", "La aplicacion volvio al estado inicial.");
        } catch (error) {
          console.error("Error al limpiar los registros.", error);
          pushFeedback("error", "No fue posible limpiar", "Ocurrio un problema al reiniciar los datos.");
        }
      },
    });
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: "#7f1d1d",
          borderRadius: 8,
          fontFamily: "Segoe UI, sans-serif",
        },
      }}
    >
      <AppShell
        totalStudents={students.length}
        filtersActive={Object.values(filters).filter(Boolean).length}
        hasDraft={Boolean(draft?.values)}
        onCreate={openCreateModal}
        onLoadDemo={handleLoadDemo}
        onClear={handleClearStudents}
      >
        <FeedbackStack feedbacks={feedbacks} onDismiss={dismissFeedback} />
        <MetricsCards metrics={metrics} />

        <FilterBar
          filters={filters}
          careerOptions={careerOptions}
          visibleTotal={filteredStudents.length}
          total={students.length}
          onFilterChange={updateFilter}
          onReset={resetFilters}
        />

        <StudentTable
          students={sortStudentsByDate(filteredStudents)}
          onEdit={openEditModal}
          onDelete={handleDeleteStudent}
        />

        <div className="support-grid">
          <StudentsOverviewMap students={filteredStudents} />
          <CareerBreakdown breakdown={metrics.porCarrera} />
          <LatestLocationCard student={latestLocatedStudent} />
        </div>

        <StudentModal
          isOpen={isModalOpen}
          isEditing={Boolean(editingId)}
          values={formValues}
          errors={formErrors}
          onChange={handleFormChange}
          onClose={closeModal}
          onSubmit={handleSubmitStudent}
          MapComponent={StudentMapPicker}
        />
      </AppShell>
    </ConfigProvider>
  );
}
