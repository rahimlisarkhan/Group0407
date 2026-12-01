import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, App, Button, Card, Form, Input, Space } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { crtBlogId } from '../services/blog.api';
import { Layout } from '../../../shared/components/Layout';
import styles from './BlogCreate.module.css';

// rules — antd Form validasiyası (formik-dəki validate funksiyasının əvəzi)
const titleRules = [
  { required: true, whitespace: true, message: 'Başlıq mütləqdir' },
  { min: 3, message: 'Başlıq ən az 3 simvol olmalıdır' },
];

const bodyRules = [
  { required: true, whitespace: true, message: 'Mətn mütləqdir' },
  { min: 10, message: 'Mətn ən az 10 simvol olmalıdır' },
];

export const BlogCreate = () => {
  const navigate = useNavigate();
  // App.useApp — tema ilə uyğun message göstərmək üçün
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  // onFinish — yalnız bütün rules keçəndə çağırılır
  const onFinish = async (values) => {
    setSubmitError('');
    setSubmitting(true);

    const response = await crtBlogId({
      title: values.title.trim(),
      body: values.body.trim(),
    });

    setSubmitting(false);

    if (response.result) {
      // Əvvəl info göstər, 1.5 saniyə sonra geri qayıt
      setDone(true);
      message.success('Blog uğurla yaradıldı!');
      setTimeout(() => navigate(-1), 1500);
      return;
    }

    setSubmitError('Blog yaradılarkən xəta baş verdi');
  };

  return (
    <Layout title="Blog yarat">
      <Card className={styles.card}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ title: '', body: '' }}
          disabled={done}>
          <Form.Item label="Başlıq" name="title" rules={titleRules}>
            <Input placeholder="Blogun başlığı" />
          </Form.Item>

          <Form.Item label="Mətn" name="body" rules={bodyRules}>
            <Input.TextArea
              placeholder="Blogun mətni"
              autoSize={{ minRows: 5, maxRows: 12 }}
              showCount
            />
          </Form.Item>

          {submitError && (
            <Alert
              type="error"
              showIcon
              title={submitError}
              className={styles.alert}
            />
          )}

          <Form.Item className={styles.actions}>
            <Space>
              <Button onClick={() => navigate(-1)}>Ləğv et</Button>
              <Button
                type="primary"
                htmlType="submit"
                icon={<SendOutlined />}
                loading={submitting}>
                Yarat
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </Layout>
  );
};

export default BlogCreate;
