import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Col, Empty, Input, Row, Spin, Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { getBlogs } from '../services/blog.api';
import { BlogCard } from '../components/BlogCard';
import { Layout } from '../../../shared/components/Layout';
import { useGetData } from '../../../shared/hooks/useGetData';
import { useGlobalStore } from '../../../shared/store/global/useGlobalStore';
import styles from './BlogsPage.module.css';
import { useUserStore } from '../../../shared/store/user';
import { useDispatch } from 'react-redux';
import { initBlogs } from '../../../shared/redux/basket';

export const BlogsPage = () => {
  const navigate = useNavigate();
  const { setBlogs } = useGlobalStore(); // Context API from React
  const [search, setSearch] = useState('');

  const { count } = useUserStore(); // Zustand

  const dispatch = useDispatch(); // Redux

  const { data, loading, error } = useGetData(getBlogs, {
    onSuccess: (blogData) => {
      setBlogs(blogData);
      // initBlogs(blogData)
      // dispatch(initBlogs(blogData));
    },
  });

  // useMemo — yalnız data və ya search dəyişəndə yenidən filter edir
  const filteredBlogs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return data;

    return data.filter((blog) => blog.title.toLowerCase().includes(query));
  }, [data, search]);

  return (
    <Layout
      title="Bloglar"
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/meqale/yarat')}>
          Create :{count}
        </Button>
      }>
      <div className={styles.toolbar}>
        <Input.Search
          allowClear
          placeholder="Başlığa görə axtar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.search}
        />
        <Tag color="blue">Cəmi {filteredBlogs.length} blog</Tag>
      </div>

      {error && <Alert type="error" showIcon title={error} />}

      <Spin spinning={loading} description="Yüklənir...">
        {!loading && filteredBlogs.length === 0 ? (
          <Empty description="Blog tapılmadı" />
        ) : (
          <Row gutter={[16, 16]} className={styles.list}>
            {filteredBlogs.map((blog) => (
              <Col key={blog.id} xs={24} sm={12} lg={8} xl={6}>
                <BlogCard
                  id={blog.id}
                  title={blog.title}
                  body={blog.body}
                  onReadMore={() => navigate(`/meqale/${blog.id}`)}
                />
              </Col>
            ))}
          </Row>
        )}
      </Spin>
    </Layout>
  );
};

export default BlogsPage;
