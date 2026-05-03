import { Button, Card, Col, Form, Input, Row, Select, Space, Typography } from "antd";
import { ClearOutlined, SearchOutlined } from "@ant-design/icons";

const { Text } = Typography;

export function FilterBar({
  filters,
  careerOptions,
  visibleTotal,
  total,
  onFilterChange,
  onReset,
}) {
  return (
    <Card
      bordered={false}
      title="Buscador y filtros"
      extra={
        <Button icon={<ClearOutlined />} onClick={onReset}>
          Limpiar filtros
        </Button>
      }
      className="section-card"
    >
      <Form layout="vertical">
        <Row gutter={[16, 0]}>
          <Col xs={24} lg={10}>
            <Form.Item label="Buscar estudiante">
              <Input
                allowClear
                prefix={<SearchOutlined />}
                value={filters.search}
                onChange={(event) => onFilterChange("search", event.target.value)}
                placeholder="Carnet, nombres o apellidos"
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} lg={7}>
            <Form.Item label="Carrera">
              <Select
                value={filters.career}
                onChange={(value) => onFilterChange("career", value)}
                options={[
                  { value: "", label: "Todas las carreras" },
                  ...careerOptions.map((career) => ({ value: career, label: career })),
                ]}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12} lg={7}>
            <Form.Item label="Estado">
              <Select
                value={filters.status}
                onChange={(value) => onFilterChange("status", value)}
                options={[
                  { value: "", label: "Todos los estados" },
                  { value: "Activo", label: "Activo" },
                  { value: "Becado", label: "Becado" },
                  { value: "Egresado", label: "Egresado" },
                  { value: "Inactivo", label: "Inactivo" },
                ]}
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>

      <Space className="filter-footer">
        <Text strong>
          Mostrando {visibleTotal} de {total} registros
        </Text>
        <Text type="secondary">Los filtros se guardan durante la sesion.</Text>
      </Space>
    </Card>
  );
}
