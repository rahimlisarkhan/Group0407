import { useLocation, useNavigate } from 'react-router-dom';
import { Button, Layout as AntLayout, Menu, Switch, Typography } from 'antd';
import {
  ArrowLeftOutlined,
  FileTextOutlined,
  HomeOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MoonOutlined,
  SettingOutlined,
  SunOutlined,
} from '@ant-design/icons';
import { FiFeather } from 'react-icons/fi';
import { useGlobalStore } from '../../store/global/useGlobalStore';
import styles from './Layout.module.css';

const { Sider, Header, Content } = AntLayout;

// Menu item-larının key-i route path-dır — klik olanda həmin path-a keçirik
const menuItems = [
  { key: '/', label: 'Home', icon: <HomeOutlined /> },
  { key: '/meqale', label: 'Bloglar', icon: <FileTextOutlined /> },
  { key: '/setting', label: 'Settings', icon: <SettingOutlined /> },
];

// URL-ə görə aktiv menyunu tap (/meqale/5 → /meqale)
const getSelectedKey = (pathname) => {
  const found = menuItems.find(
    ({ key }) => key !== '/' && pathname.startsWith(key),
  );

  return found ? found.key : '/';
};

// Standart panel: solda Sider (menu), sağda yuxarıda Header, altında Content (children)
// small — səhifənin öz yan menyusu var (məs. Settings), sol menu həmişə dar qalır
export const Layout = ({ title, small = false, extra, children }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { theme, toggleTheme, menuCollapsed, toggleMenu } = useGlobalStore();

  // menuCollapsed global store-dadır — səhifə dəyişəndə sıfırlanmır
  const collapsed = small || menuCollapsed;

  return (
    <AntLayout className={styles.layout}>
      <Sider
        width={220}
        collapsedWidth={72}
        collapsed={collapsed}
        trigger={null}
        className={styles.sider}>
        <div className={styles.logo} onClick={() => navigate('/')}>
          <FiFeather className={styles.logoIcon} />
          {!collapsed && 'BlogApp'}
        </div>

        {/* Sider collapsed olanda Menu özü inlineCollapsed rejiminə keçir */}
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[getSelectedKey(pathname)]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          className={styles.menu}
        />
      </Sider>

      <AntLayout>
        <Header className={styles.header}>
          <div className={styles.headerLeft}>
            {!small && (
              <Button
                type="text"
                aria-label={collapsed ? 'Menyunu aç' : 'Menyunu sıx'}
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={toggleMenu}
              />
            )}
            <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
              Geri
            </Button>
            <Typography.Title level={4} className={styles.title}>
              {title}
            </Typography.Title>
          </div>

          <div className={styles.headerRight}>
            {extra}
            <Switch
              checked={theme === 'dark'}
              onChange={toggleTheme}
              checkedChildren={<MoonOutlined />}
              unCheckedChildren={<SunOutlined />}
            />
          </div>
        </Header>

        <Content className={styles.main}>{children}</Content>
      </AntLayout>
    </AntLayout>
  );
};
