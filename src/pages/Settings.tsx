import { Link } from "react-router-dom";

export default function Settings() {
  return (
    <div className="page">
      <Link to="/me" className="back-link">← 返回我的</Link>
      <h1>设置</h1>
      <p className="subtitle">隐私政策、用户协议、关于我们</p>
      <div className="card">
        <ul className="info-list">
          <li>
            <span>隐私政策</span>
            <span>查看隐私政策</span>
          </li>
          <li>
            <span>用户协议</span>
            <span>查看用户协议</span>
          </li>
          <li>
            <span>关于我们</span>
            <span>AI理财助手 v1.0</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
