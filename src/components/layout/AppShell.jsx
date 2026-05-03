import { Button, Card, Flex, Layout, Space, Statistic, Tag, Typography } from "antd";
import {
  DeleteOutlined,
  ExperimentOutlined,
  FileTextOutlined,
  PlusOutlined,
} from "@ant-design/icons";

const { Content } = Layout;
const { Title, Text } = Typography;

export function AppShell({
  children,
  totalStudents,
  filtersActive,
  hasDraft,
  onCreate,
  onLoadDemo,
  onClear,
}) {
  return (
    <Layout className="app-layout">
      <Content className="app-shell">
        <Card className="app-header" bordered={false}>
          <Flex align="center" justify="space-between" gap={24} wrap>
            <div>
              <Tag color="volcano" icon={<FileTextOutlined />}>
                Proyecto frontend
              </Tag>
              <Title level={2} className="app-title">
                Registro basico de estudiantes
              </Title>
              <Text type="secondary">
                CRUD con almacenamiento local, filtros, geolocalizacion, mapa y metricas.
              </Text>
            </div>

            <Space wrap>
              <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
                Nuevo estudiante
              </Button>
              <Button icon={<ExperimentOutlined />} onClick={onLoadDemo}>
                Cargar demo
              </Button>
              <Button danger icon={<DeleteOutlined />} onClick={onClear}>
                Limpiar
              </Button>
            </Space>
          </Flex>

          <div className="header-stats">
            <div className="header-stat-item stat-students">
              <Statistic title="Estudiantes" value={totalStudents} />
            </div>
            <div className="header-stat-item stat-filters">
              <Statistic title="Filtros activos" value={filtersActive} />
            </div>
            <div className="header-stat-item stat-draft">
              <Statistic title="Borrador" value={hasDraft ? "Disponible" : "Sin borrador"} />
            </div>
          </div>
        </Card>

        {children}
      </Content>
    </Layout>
  );
}
