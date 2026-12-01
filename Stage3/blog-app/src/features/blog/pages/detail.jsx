import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card, Result, Tag, Typography } from 'antd';
import { ArrowLeftOutlined, UserOutlined } from '@ant-design/icons';
import { getBlogId } from '../services/blog.api';
import { Layout } from '../../../shared/components/Layout';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { useGetData } from '../../../shared/hooks/useGetData';
import styles from './BlogDetail.module.css';

export const BlogDetail = () => {
  // useParams — URL-dəki dinamik hissəni (/meqale/:blogId) oxuyur
  const { blogId } = useParams();
  const navigate = useNavigate();

  const { data: blog, loading, error } = useGetData(() => getBlogId(blogId));

  const backButton = (
    <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/meqale')}>
      Bloglara qayıt
    </Button>
  );

  if (loading) {
    return (
      <Layout title="Blog detail">
        <LoadingSkeleton rows={6} />
      </Layout>
    );
  }

  if (error || !blog?.id) {
    return (
      <Layout title="Blog detail">
        <Result
          status="404"
          title="404"
          subTitle="Axtardığınız blog tapılmadı."
          extra={backButton}
        />
      </Layout>
    );
  }

  return (
    <Layout title="Blog detail" extra={backButton}>
      <Card className={styles.card}>
        <div className={styles.meta}>
          <Tag color="purple">#{blog.id}</Tag>
          {blog.userId && (
            <Tag icon={<UserOutlined />}>Müəllif #{blog.userId}</Tag>
          )}
        </div>

        <Typography>
          <Typography.Title level={2} className={styles.title}>
            {blog.title}
          </Typography.Title>
          <Typography.Paragraph className={styles.body}>
            {blog.body}
          </Typography.Paragraph>
        </Typography>
      </Card>
    </Layout>
  );
};

export default BlogDetail;
