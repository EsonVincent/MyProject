import { Link } from "react-router-dom";

interface MeProps {
  userName: string | null;
}

export default function Me({ userName }: MeProps) {
  const loggedIn = !!userName;

  return (
    <div className="page">
      <h1>我的</h1>

      <div className="card">
        <h2>账户状态</h2>
        {loggedIn ? (
          <p className="subtitle">已登录用户：{userName}</p>
        ) : (
          <p className="subtitle">
            当前未登录，登录后可查看个人资产与理财记录。
          </p>
        )}
        {!loggedIn && (
          <div style={{ marginTop: "0.75rem", display: "flex", gap: "0.5rem" }}>
            <Link to="/login" className="btn primary small">
              登录
            </Link>
            <Link to="/register" className="btn secondary small">
              注册
            </Link>
          </div>
        )}
      </div>

      <Link to="/me/account" className="me-card-link">
        <div className="card">
          <h2>账户信息</h2>
          <p className="subtitle">查看资产概览与理财记录（演示数据）</p>
          <span className="me-card-arrow">→</span>
        </div>
      </Link>
      <Link to="/advisor" className="me-card-link">
        <div className="card">
          <h2>风险测评</h2>
          <p className="subtitle">查看历史测评结果与投资者画像</p>
          <span className="me-card-arrow">→</span>
        </div>
      </Link>
      <Link to="/me/settings" className="me-card-link">
        <div className="card">
          <h2>设置</h2>
          <p className="subtitle">隐私政策、用户协议、关于我们</p>
          <span className="me-card-arrow">→</span>
        </div>
      </Link>
    </div>
  );
}
