import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface RegisterProps {
  onRegister: (name: string) => void;
}

export default function Register({ onRegister }: RegisterProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      alert("两次输入的密码不一致，请检查。");
      return;
    }
    const displayName = name.trim() || phone.trim() || "理财用户";
    onRegister(displayName);
    navigate("/me");
  };

  return (
    <div className="page">
      <Link to="/me" className="back-link">
        ← 返回我的
      </Link>
      <h1>注册</h1>
      <p className="subtitle">注册一个演示账户，体验个性化理财功能。</p>

      <form className="card form" onSubmit={handleSubmit}>
        <label>
          昵称
          <input
            type="text"
            placeholder="例如：小明"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          手机号
          <input
            type="tel"
            placeholder="仅用于演示，不会真实发送短信"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </label>
        <label>
          设置登录密码
          <input
            type="password"
            placeholder="请输入密码（演示环境）"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <label>
          确认密码
          <input
            type="password"
            placeholder="请再次输入密码"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </label>
        <button type="submit" className="btn primary full-width">
          注册并登录
        </button>
        <p className="hint">
          本页面为前端演示，不连接真实银行系统，也不会保存你的任何真实账户信息。
        </p>
        <p className="hint">
          已有账户？{" "}
          <Link to="/login">
            去登录
          </Link>
        </p>
      </form>
    </div>
  );
}

