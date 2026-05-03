import { Alert, Space } from "antd";

export function FeedbackStack({ feedbacks, onDismiss }) {
  if (feedbacks.length === 0) {
    return null;
  }

  return (
    <Space direction="vertical" size={12} className="feedback-stack">
      {feedbacks.map((feedback) => (
        <Alert
          key={feedback.id}
          type={feedback.tone}
          message={feedback.title}
          description={feedback.message}
          closable
          showIcon
          onClose={() => onDismiss(feedback.id)}
        />
      ))}
    </Space>
  );
}
