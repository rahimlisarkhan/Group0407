import { Card, Skeleton } from 'antd';
import styles from './LoadingSkeleton.module.css';

// Ümumi yüklənmə skeleton-u — rows: paraqraf sətirlərinin sayı
export const LoadingSkeleton = ({ rows = 4 }) => {
  return (
    <Card className={styles.card}>
      <Skeleton active paragraph={{ rows }} />
    </Card>
  );
};
