import { ConfigProvider, message } from "antd";
import React, { useEffect } from "react";
import { qiankunWindow } from "vite-plugin-qiankun/dist/helper";
import "./App.css";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

const App = () => {
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    console.log("用户管理微应用已加载，路由基础路径:", window);

    // 通知主应用微应用已准备好
    if (qiankunWindow.__POWERED_BY_QIANKUN__) {
      console.log("运行在 Qiankun 微前端环境中");
    } else {
      console.log("独立运行");
    }
  }, []);

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#00b96b",
        },
      }}
    >
      {contextHolder}
      <div className="user-management-app">
        <div className="app-header">
          <h1>用户管理系统</h1>
          <div className="app-info">
            <span className="env-badge">
              {qiankunWindow.__POWERED_BY_QIANKUN__ ? "微前端模式" : "独立模式"}
            </span>
          </div>
        </div>
        <div className="app-content">
          <div className="form-section">
            <UserForm onSuccess={() => messageApi.success("操作成功")} />
          </div>
          <div className="list-section">
            <UserList />
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default App;
