import { Link } from "react-router-dom";

interface AccountProps {
  userName: string | null;
}

export default function Account({ userName }: AccountProps) {
  const loggedIn = !!userName;

  return (
    <div className="page">
      <Link to="/me" className="back-link">← 返回我的</Link>
      <h1>账户信息</h1>
      <p className="subtitle">
        {loggedIn
          ? `欢迎你，${userName}。以下为演示版账户信息示意。`
          : "登录后可查看个人资产与理财记录。"}
      </p>
      <div className="card">
        {loggedIn ? (
          <ul className="info-list">
            <li>
              <span>账户名</span>
              <span>{userName}</span>
            </li>
            <li>
              <span>总资产（示意）</span>
              <span>￥128,456.78</span>
            </li>
            <li>
              <span>昨日收益（示意）</span>
              <span>+￥132.45</span>
            </li>
            <li>
              <span>持有理财产品（示意）</span>
              <span>3 只</span>
            </li>
          </ul>
        ) : (
          <>
            <p className="placeholder">
              请先登录，登录后可查看资产、持仓及理财记录。
            </p>
            <div style={{ marginTop: "0.75rem", display: "flex", gap: "0.5rem" }}>
              <Link to="/login" className="btn primary small">
                登录
              </Link>
              <Link to="/register" className="btn secondary small">
                注册
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
