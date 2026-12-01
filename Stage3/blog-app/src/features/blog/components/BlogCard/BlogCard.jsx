import { memo } from 'react';
import { Button, Card, Tag, Typography } from 'antd';
import {
  EyeInvisibleOutlined,
  EyeOutlined,
  ReadOutlined,
} from '@ant-design/icons';
import { useHandleBoolean } from '../../../../shared/hooks/useHandleBoolean';
import styles from './BlogCard.module.css';

// memo — props dəyişməyibsə kart yenidən render olunmur
export const BlogCard = memo(({ id, title, body, onReadMore }) => {
  const { show, handleToggle } = useHandleBoolean();

  return (
    <Card
      hoverable
      className={styles.card}
      title={<Tag color="purple">#{id}</Tag>}
      actions={[
        <Button
          key="read"
          type="link"
          icon={<ReadOutlined />}
          onClick={onReadMore}>
          Read more
        </Button>,
        <Button
          key="toggle"
          type="text"
          icon={show ? <EyeInvisibleOutlined /> : <EyeOutlined />}
          onClick={handleToggle}>
          {show ? 'Hide' : 'Show'}
        </Button>,
      ]}>
      <Typography.Title level={5} className={styles.title}>
        {title}
      </Typography.Title>

      {show && (
        <Typography.Paragraph
          type="secondary"
          ellipsis={{ rows: 3 }}
          className={styles.body}>
          {body}
        </Typography.Paragraph>
      )}
    </Card>
  );
});
