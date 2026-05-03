import { Card, List, Progress, Typography } from "antd";

const { Text } = Typography;

export function CareerBreakdown({ breakdown }) {
  const entries = Object.entries(breakdown ?? {}).sort((left, right) => right[1] - left[1]);
  const total = entries.reduce((sum, [, amount]) => sum + amount, 0);

  return (
    <Card bordered={false} title="Resumen por carrera" className="section-card">
      <List
        dataSource={entries}
        locale={{ emptyText: "Agrega estudiantes para ver el resumen." }}
        renderItem={([career, amount]) => (
          <List.Item>
            <div className="career-item">
              <div>
                <Text strong>{career}</Text>
                <Progress
                  percent={total ? Math.round((amount / total) * 100) : 0}
                  showInfo={false}
                  size="small"
                />
              </div>
              <Text strong>{amount}</Text>
            </div>
          </List.Item>
        )}
      />
    </Card>
  );
}
