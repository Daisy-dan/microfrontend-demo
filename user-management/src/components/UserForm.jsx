import { EditOutlined, UserAddOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, Select, Space } from "antd";
import React, { useEffect, useState } from "react";

const { Option } = Select;

const UserForm = ({ onSuccess }) => {
  const [form] = Form.useForm();
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // 监听编辑事件
  useEffect(() => {
    const handleEditUser = (event) => {
      const user = event.detail;
      setEditingUser(user);
      form.setFieldsValue(user);
    };

    window.addEventListener("editUser", handleEditUser);

    return () => {
      window.removeEventListener("editUser", handleEditUser);
    };
  }, [form]);

  const roles = [
    { label: "管理员", value: "admin" },
    { label: "编辑", value: "editor" },
    { label: "查看者", value: "viewer" },
  ];

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      // 模拟 API 调用
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const users = JSON.parse(localStorage.getItem("users") || "[]");

      if (editingUser) {
        // 编辑用户
        const index = users.findIndex((user) => user.id === editingUser.id);
        if (index !== -1) {
          users[index] = { ...editingUser, ...values };
        }
      } else {
        // 新增用户
        const newUser = {
          id: Date.now().toString(),
          ...values,
          createTime: new Date().toISOString(),
        };
        users.push(newUser);
      }

      localStorage.setItem("users", JSON.stringify(users));
      form.resetFields();
      setEditingUser(null);
      onSuccess?.();

      // 触发用户列表更新
      window.dispatchEvent(new CustomEvent("usersUpdated"));
    } catch (error) {
      console.error("保存用户失败:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setEditingUser(null);
  };

  return (
    <Card title={editingUser ? "编辑用户" : "新增用户"} className="user-form">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ role: "viewer" }}
      >
        <Form.Item
          name="name"
          label="用户名"
          rules={[{ required: true, message: "请输入用户名" }]}
        >
          <Input placeholder="请输入用户名" />
        </Form.Item>

        <Form.Item
          name="email"
          label="邮箱"
          rules={[
            { required: true, message: "请输入邮箱" },
            { type: "email", message: "请输入有效的邮箱地址" },
          ]}
        >
          <Input placeholder="请输入邮箱" />
        </Form.Item>

        <Form.Item
          name="phone"
          label="手机号"
          rules={[
            { required: true, message: "请输入手机号" },
            { pattern: /^1[3-9]\d{9}$/, message: "请输入有效的手机号" },
          ]}
        >
          <Input placeholder="请输入手机号" />
        </Form.Item>

        <Form.Item
          name="role"
          label="角色"
          rules={[{ required: true, message: "请选择角色" }]}
        >
          <Select placeholder="请选择角色">
            {roles.map((role) => (
              <Option key={role.value} value={role.value}>
                {role.label}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item>
          <Space>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={editingUser ? <EditOutlined /> : <UserAddOutlined />}
            >
              {editingUser ? "更新" : "新增"}
            </Button>
            <Button onClick={handleReset}>重置</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default UserForm;
