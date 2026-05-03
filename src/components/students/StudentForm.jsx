import { Col, Form, Input, InputNumber, Row, Select } from "antd";
import { CAREER_OPTIONS, CYCLE_OPTIONS, STATUS_OPTIONS } from "../../constants/studentOptions.js";

function fieldStatus(errors, name) {
  return {
    validateStatus: errors[name] ? "error" : "",
    help: errors[name] || null,
  };
}

export function StudentForm({ values, errors, onChange }) {
  return (
    <Form layout="vertical" className="student-form">
      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Form.Item label="Carnet" {...fieldStatus(errors, "carnet")}>
            <Input value={values.carnet} onChange={(event) => onChange("carnet", event.target.value)} />
          </Form.Item>
        </Col>

        <Col xs={24} md={12}>
          <Form.Item label="Correo institucional" {...fieldStatus(errors, "correoInstitucional")}>
            <Input
              type="email"
              value={values.correoInstitucional}
              onChange={(event) => onChange("correoInstitucional", event.target.value)}
            />
          </Form.Item>
        </Col>

        <Col xs={24} md={12}>
          <Form.Item label="Nombres" {...fieldStatus(errors, "nombres")}>
            <Input value={values.nombres} onChange={(event) => onChange("nombres", event.target.value)} />
          </Form.Item>
        </Col>

        <Col xs={24} md={12}>
          <Form.Item label="Apellidos" {...fieldStatus(errors, "apellidos")}>
            <Input value={values.apellidos} onChange={(event) => onChange("apellidos", event.target.value)} />
          </Form.Item>
        </Col>

        <Col xs={24} md={8}>
          <Form.Item label="Edad" {...fieldStatus(errors, "edad")}>
            <InputNumber
              min={15}
              max={80}
              className="full-input"
              value={values.edad === "" ? null : Number(values.edad)}
              onChange={(value) => onChange("edad", value ?? "")}
            />
          </Form.Item>
        </Col>

        <Col xs={24} md={8}>
          <Form.Item label="Telefono" {...fieldStatus(errors, "telefono")}>
            <Input value={values.telefono} onChange={(event) => onChange("telefono", event.target.value)} />
          </Form.Item>
        </Col>

        <Col xs={24} md={8}>
          <Form.Item label="Encargado" {...fieldStatus(errors, "encargado")}>
            <Input value={values.encargado} onChange={(event) => onChange("encargado", event.target.value)} />
          </Form.Item>
        </Col>

        <Col xs={24}>
          <Form.Item label="Direccion" {...fieldStatus(errors, "direccion")}>
            <Input.TextArea
              rows={2}
              value={values.direccion}
              onChange={(event) => onChange("direccion", event.target.value)}
            />
          </Form.Item>
        </Col>

        <Col xs={24} md={10}>
          <Form.Item label="Carrera" {...fieldStatus(errors, "carrera")}>
            <Select
              value={values.carrera}
              onChange={(value) => onChange("carrera", value)}
              options={[
                { value: "", label: "Selecciona" },
                ...CAREER_OPTIONS.map((career) => ({ value: career, label: career })),
              ]}
            />
          </Form.Item>
        </Col>

        <Col xs={24} md={4}>
          <Form.Item label="Ciclo" {...fieldStatus(errors, "ciclo")}>
            <Select
              value={values.ciclo}
              onChange={(value) => onChange("ciclo", value)}
              options={[
                { value: "", label: "Selecciona" },
                ...CYCLE_OPTIONS.map((cycle) => ({ value: cycle, label: cycle })),
              ]}
            />
          </Form.Item>
        </Col>

        <Col xs={24} md={5}>
          <Form.Item label="Promedio" {...fieldStatus(errors, "promedio")}>
            <InputNumber
              min={0}
              max={10}
              step={0.01}
              className="full-input"
              value={values.promedio === "" ? null : Number(values.promedio)}
              onChange={(value) => onChange("promedio", value ?? "")}
            />
          </Form.Item>
        </Col>

        <Col xs={24} md={5}>
          <Form.Item label="Estado" {...fieldStatus(errors, "estado")}>
            <Select
              value={values.estado}
              onChange={(value) => onChange("estado", value)}
              options={[
                { value: "", label: "Selecciona" },
                ...STATUS_OPTIONS.map((status) => ({ value: status, label: status })),
              ]}
            />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
}
