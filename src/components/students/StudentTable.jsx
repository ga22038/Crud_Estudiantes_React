import { Button, Card, Popconfirm, Space, Table, Tag, Typography } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { formatDateTime } from "../../utils/studentHelpers.js";

const { Text } = Typography;

const STATUS_COLORS = {
  Activo: "volcano",
  Becado: "orange",
  Egresado: "gold",
  Inactivo: "default",
};

export function StudentTable({ students, onEdit, onDelete }) {
  const columns = [
    {
      title: "Carnet",
      dataIndex: "carnet",
      width: 150,
      render: (value, student) => (
        <Space direction="vertical" size={0}>
          <Text strong>{value}</Text>
          <Text type="secondary">{formatDateTime(student.fechaRegistro)}</Text>
        </Space>
      ),
    },
    {
      title: "Estudiante",
      dataIndex: "nombres",
      width: 220,
      render: (_, student) => (
        <Space direction="vertical" size={0}>
          <Text strong>
            {student.nombres} {student.apellidos}
          </Text>
          <Text type="secondary">{student.correoInstitucional}</Text>
        </Space>
      ),
    },
    {
      title: "Carrera",
      dataIndex: "carrera",
      width: 240,
      render: (value, student) => (
        <Space direction="vertical" size={0}>
          <Text>{value}</Text>
          <Text type="secondary">Ciclo {student.ciclo}</Text>
        </Space>
      ),
    },
    {
      title: "Estado",
      dataIndex: "estado",
      width: 120,
      render: (value) => <Tag color={STATUS_COLORS[value] ?? "default"}>{value}</Tag>,
    },
    {
      title: "Promedio",
      dataIndex: "promedio",
      width: 120,
      render: (value, student) => (
        <Space direction="vertical" size={0}>
          <Text strong>{Number(value ?? 0).toFixed(2)}</Text>
          <Text type="secondary">{student.edad} anios</Text>
        </Space>
      ),
    },
    {
      title: "Ubicacion",
      dataIndex: "ubicacionTexto",
      ellipsis: true,
      render: (value) => value || <Text type="secondary">Sin ubicacion</Text>,
    },
    {
      title: "Acciones",
      fixed: "right",
      width: 180,
      render: (_, student) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => onEdit(student.id)}>
            Editar
          </Button>
          <Popconfirm
            title="Eliminar estudiante"
            description={`Se eliminara a ${student.nombres} ${student.apellidos}.`}
            okText="Eliminar"
            cancelText="Cancelar"
            okButtonProps={{ danger: true }}
            onConfirm={() => onDelete(student.id)}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card bordered={false} title="Listado de estudiantes" className="section-card students-table-card">
      <Table
        rowKey="id"
        columns={columns}
        dataSource={students}
        scroll={{ x: 1180 }}
        pagination={{ pageSize: 6, showSizeChanger: false }}
        locale={{ emptyText: "No hay estudiantes para mostrar con los filtros actuales." }}
      />
    </Card>
  );
}
