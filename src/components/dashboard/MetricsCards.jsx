import { Card, Col, Row, Statistic } from "antd";
import {
  EnvironmentOutlined,
  ReadOutlined,
  RiseOutlined,
  TeamOutlined,
  UserDeleteOutlined,
  UserOutlined,
} from "@ant-design/icons";

export function MetricsCards({ metrics }) {
  const cards = [
    ["Registros visibles", metrics.total ?? 0, <TeamOutlined key="team" />, "metric-total"],
    ["Activos", metrics.porEstado?.Activo ?? 0, <UserOutlined key="active" />, "metric-active"],
    ["Inactivos", metrics.porEstado?.Inactivo ?? 0, <UserDeleteOutlined key="inactive" />, "metric-inactive"],
    ["Promedio", Number(metrics.promedioGeneral ?? 0).toFixed(2), <RiseOutlined key="average" />, "metric-average"],
    ["Mayores de edad", metrics.mayoresEdad ?? 0, <ReadOutlined key="adults" />, "metric-adults"],
    ["Con ubicacion", metrics.conUbicacion ?? 0, <EnvironmentOutlined key="location" />, "metric-location"],
  ];

  return (
    <Row gutter={[16, 16]} className="metrics-row">
      {cards.map(([label, value, icon, className]) => (
        <Col xs={24} sm={12} lg={8} xl={4} key={label}>
          <Card bordered={false} className={`metric-card ${className}`}>
            <Statistic title={label} value={value} prefix={icon} />
          </Card>
        </Col>
      ))}
    </Row>
  );
}
