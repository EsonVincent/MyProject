import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface LoginProps {
  onLogin: (name: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = name.trim() || phone.trim() || "理财用户";
    onLogin(displayName);
    navigate("/me");
  };

  return (
    <div className="page">
      <Link to="/me" className="back-link">
        ← 返回我的
      </Link>
      <h1>登录</h1>
      <p className="subtitle">登录后可查看个人资产与理财记录（演示环境，无真实开户）。</p>

      <form className="card form" onSubmit={handleSubmit}>
        <label>
          昵称（可选）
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
          登录密码
          <input
            type="password"
            placeholder="请输入密码（演示环境）"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button type="submit" className="btn primary full-width">
          登录
        </button>
        <p className="hint">
          本页面为前端演示，不连接真实银行系统，也不会保存你的任何真实账户信息。
        </p>
        <p className="hint">
          还没有账户？{" "}
          <Link to="/register">
            去注册
          </Link>
        </p>
      </form>
    </div>
  );
}

