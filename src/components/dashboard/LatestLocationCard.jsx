import { Card, Empty, Space, Typography } from "antd";
import { EnvironmentOutlined } from "@ant-design/icons";
import { getStudentCoordinates } from "../../utils/studentHelpers.js";

const { Text } = Typography;

export function LatestLocationCard({ student }) {
  const coordinates = getStudentCoordinates(student);

  return (
    <Card bordered={false} title="Ultima ubicacion visible" className="section-card">
      {!student ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Sin ubicaciones registradas" />
      ) : (
        <Space direction="vertical" size={4}>
          <Text strong>
            <EnvironmentOutlined /> {student.ubicacionTexto || "Ubicacion capturada"}
          </Text>
          <Text type="secondary">
            {student.nombres} {student.apellidos}
          </Text>
          <Text type="secondary">
            {coordinates ? `${coordinates.lat.toFixed(5)}, ${coordinates.lng.toFixed(5)}` : "Sin coordenadas"}
          </Text>
        </Space>
      )}
    </Card>
  );
}
