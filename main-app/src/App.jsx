import {
  DashboardOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Card,
  Col,
  ConfigProvider,
  Layout,
  Menu,
  Row,
  Statistic,
  theme,
} from "antd";
import { registerMicroApps, setDefaultMountApp, start } from "qiankun";
import React, { useEffect, useState } from "react";
import "./App.css";

const { Header, Content, Sider } = Layout;

// 微应用配置
const microApps = [
  {
    name: "user-management", // 微应用名称，唯一标识
    entry: "/user-management", // 微应用入口地址
    container: "#subapp-container", // 微应用挂载的容器ID
    activeRule: "/user", // 微应用激活规则
    props: {
      routerBase: "/user", // 微应用的基准路由，默认是 /
    },
  },
];

const App = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeApp, setActiveApp] = useState("/user");
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // 注册并启动微应用
  useEffect(() => {
    // 检查主应用容器
    const checkContainer = () => {
      const container = document.getElementById("subapp-container");
      if (container) {
        console.log("容器:", container);
      }
    };

    // 注册微应用
    registerMicroApps(microApps, {
      beforeLoad: (app) => {
        console.log("[主应用] 开始加载微应用:", app.name);
        return Promise.resolve();
      },
      beforeMount: (app) => {
        console.log("[主应用] 开始挂载微应用:", app.name);
        return Promise.resolve();
      },
      afterMount: (app) => {
        console.log("[主应用] 微应用挂载完成:", app);
        setActiveApp(app.props.routerBase);
      },
      afterUnmount: (app) => {
        console.log("[主应用] 微应用卸载完成:", app.name);
      },
    });
    // 启动 qiankun
    // 启动Qiankun，建议开启样式隔离
    start({
      sandbox: {
        experimentalStyleIsolation: true, // 避免子应用样式污染
      },
    });

    // 延迟检查，确保 DOM 已更新
    setTimeout(checkContainer, 1000);

    // 设置默认进入的子应用
    setDefaultMountApp("/user");

    // 设置初始激活的应用
    const pathname = window.location.pathname;
    if (pathname.startsWith("/user")) {
      setActiveApp("/user");
    }
  }, []);

  // 菜单项配置
  const menuItems = [
    {
      key: "/user",
      icon: <TeamOutlined />,
      label: "用户管理",
    },
    {
      key: "/dashboard",
      icon: <DashboardOutlined />,
      label: "仪表板",
    },
    {
      key: "/settings",
      icon: <SettingOutlined />,
      label: "系统设置",
    },
  ];

  // 处理菜单点击
  const handleMenuClick = ({ key }) => {
    setActiveApp(key);
    window.history.pushState({}, "", key);
  };

  // 渲染主应用内容（当没有微应用激活时显示）
  const renderMainContent = () => {
    if (activeApp !== "/user") {
      return (
        <div className="main-content">
          <div style={{ marginBottom: 24 }}>
            <h1>欢迎使用微前端平台</h1>
            <p>请从左侧菜单选择要访问的功能模块</p>
          </div>

          <Row gutter={16}>
            <Col span={6}>
              <Card>
                <Statistic
                  title="活跃用户"
                  value={1128}
                  prefix={<UserOutlined />}
                />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic
                  title="总访问量"
                  value={9324}
                  prefix={<DashboardOutlined />}
                />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic
                  title="系统评分"
                  value={4.8}
                  precision={1}
                  prefix={<SettingOutlined />}
                />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic
                  title="微应用数量"
                  value={3}
                  prefix={<TeamOutlined />}
                />
              </Card>
            </Col>
          </Row>

          <Row gutter={16} style={{ marginTop: 24 }}>
            <Col span={12}>
              <Card title="平台特性">
                <ul>
                  <li>✅ 微应用独立开发、独立部署</li>
                  <li>✅ 技术栈无关，支持 React、Vue、Angular</li>
                  <li>✅ 样式和 JavaScript 隔离</li>
                  <li>✅ 应用间通信机制</li>
                  <li>✅ 统一的用户体验</li>
                </ul>
              </Card>
            </Col>
            <Col span={12}>
              <Card title="快速开始">
                <p>1. 点击左侧"用户管理"访问微应用</p>
                <p>2. 体验完整的用户 CRUD 功能</p>
                <p>3. 观察微前端的独立运行特性</p>
                <p>4. 尝试刷新页面，状态保持不变</p>
              </Card>
            </Col>
          </Row>
        </div>
      );
    }
    return null;
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1890ff",
        },
      }}
    >
      <Layout style={{ minHeight: "100vh" }}>
        {/* 侧边栏 */}
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          theme="dark"
        >
          <div className="logo">
            <h2>{collapsed ? "MF" : "微前端平台"}</h2>
          </div>
          <Menu
            theme="dark"
            selectedKeys={[activeApp]}
            mode="inline"
            items={menuItems}
            onClick={handleMenuClick}
          />
        </Sider>

        {/* 主内容区域 */}
        <Layout>
          {/* 顶部导航 */}
          <Header
            style={{
              padding: "0 24px",
              background: colorBgContainer,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 1px 4px rgba(0,21,41,0.08)",
            }}
          >
            <h2
              style={{
                margin: 0,
                color: "#1890ff",
                fontSize: "20px",
                fontWeight: "600",
              }}
            >
              {activeApp === "/user" ? "用户管理系统" : "微前端主应用"}
            </h2>
            <div className="user-info">
              <span>欢迎，管理员</span>
            </div>
          </Header>

          {/* 内容区域 */}
          <Content
            style={{
              margin: "24px 16px",
              padding: 24,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
              overflow: "auto",
            }}
          >
            {/* 微应用容器 */}
            <div
              id="subapp-container"
              style={{
                minHeight: "calc(100vh - 200px)",
              }}
            />

            {/* 主应用默认内容 */}
            {renderMainContent()}
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default App;
