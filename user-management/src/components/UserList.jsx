import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Button, Card, Popconfirm, Space, Table, Tag, message } from "antd";
import React, { useEffect, useState } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUsers();

    // 监听用户更新事件
    const handleUsersUpdated = () => {
      loadUsers();
    };

    window.addEventListener("usersUpdated", handleUsersUpdated);

    return () => {
      window.removeEventListener("usersUpdated", handleUsersUpdated);
    };
  }, []);

  const loadUsers = () => {
    const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    setUsers(savedUsers);
  };

  const handleEdit = (user) => {
    // 通过自定义事件传递编辑用户信息
    const event = new CustomEvent("editUser", { detail: user });
    window.dispatchEvent(event);
  };

  const handleDelete = async (userId) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const updatedUsers = users.filter((user) => user.id !== userId);
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      setUsers(updatedUsers);
      message.success("删除成功");

      // 触发用户更新事件
      window.dispatchEvent(new CustomEvent("usersUpdated"));
    } catch (error) {
      message.error("删除失败");
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = (role) => {
    const colors = {
      admin: "red",
      editor: "blue",
      viewer: "green",
    };
    return colors[role] || "default";
  };

  const getRoleText = (role) => {
    const texts = {
      admin: "管理员",
      editor: "编辑",
      viewer: "查看者",
    };
    return texts[role] || role;
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
    },
    {
      title: "用户名",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "邮箱",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "手机号",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "角色",
      dataIndex: "role",
      key: "role",
      render: (role) => (
        <Tag color={getRoleColor(role)}>{getRoleText(role)}</Tag>
      ),
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      render: (time) => new Date(time).toLocaleString(),
    },
    {
      title: "操作",
      key: "actions",
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定删除这个用户吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card title="用户列表" className="user-table">
      <Table
        columns={columns}
        dataSource={users}
        rowKey="id"
        loading={loading}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条记录`,
        }}
        scroll={{ x: 800 }}
      />
    </Card>
  );
};

export default UserList;
