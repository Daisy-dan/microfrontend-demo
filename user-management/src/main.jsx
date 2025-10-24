import React from "react";
import ReactDOM from "react-dom/client";
import {
  qiankunWindow,
  renderWithQiankun,
} from "vite-plugin-qiankun/dist/helper";
import App from "./App";

let root = null;

function render(props = {}) {
  const { container } = props;
  const dom = container
    ? container.querySelector("#user-management-root")
    : document.getElementById("user-management-root");
  console.log("dom-qiankunWindow", dom, qiankunWindow);
  root = ReactDOM.createRoot(dom);
  root.render(
    <App />
    // 设置路由的basename，在qiankun中运行时需要
    // <BrowserRouter
    //   basename={qiankunWindow.__POWERED_BY_QIANKUN__ ? "/user-management" : ""}
    // >

    // </BrowserRouter>
  );
}

// 独立运行时，直接渲染
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render({});
}

// 导出qiankun生命周期钩子
renderWithQiankun({
  // 子应用初始化时触发
  bootstrap() {
    console.log("react app bootstraped");
  },
  // 子应用挂载时触发
  mount(props) {
    console.log("react app mounted");
    render(props);
  },
  // 子应用卸载时触发
  unmount(props) {
    console.log("react app unmount");
    if (root) {
      root.unmount();
      root = null;
    }
  },
});
