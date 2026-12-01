import { App as AntApp, ConfigProvider, theme as antdTheme } from 'antd';
import { useGlobalStore } from '../../store/global/useGlobalStore';

// ConfigProvider — bütün antd komponentləri üçün ümumi tema
// AntApp — message / notification / modal hook-larını (App.useApp) aktiv edir
export const AntdProvider = ({ children }) => {
  const { theme } = useGlobalStore();

  return (
    <ConfigProvider
      theme={{
        algorithm:
          theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: '#4f46e5',
          borderRadius: 8,
        },
      }}>
      <AntApp>{children}</AntApp>
    </ConfigProvider>
  );
};
