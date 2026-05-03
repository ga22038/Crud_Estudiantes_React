import { Button, Modal, Space } from "antd";
import { StudentForm } from "./StudentForm.jsx";

export function StudentModal({
  isOpen,
  isEditing,
  values,
  errors,
  onChange,
  onClose,
  onSubmit,
  MapComponent,
}) {
  return (
    <Modal
      title={isEditing ? "Editar estudiante" : "Registrar estudiante"}
      open={isOpen}
      onCancel={onClose}
      width={980}
      destroyOnHidden
      footer={
        <Space>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="primary" onClick={onSubmit}>
            {isEditing ? "Actualizar estudiante" : "Guardar estudiante"}
          </Button>
        </Space>
      }
    >
      <Space direction="vertical" size={20} className="modal-content-stack">
        <StudentForm values={values} errors={errors} onChange={onChange} />
        <MapComponent values={values} onChange={onChange} />
      </Space>
    </Modal>
  );
}
