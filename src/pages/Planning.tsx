import { Link } from "react-router-dom";

export default function Planning() {
  return (
    <div className="page">
      <Link to="/" className="back-link">← 返回首页</Link>
      <h1>场景化理财规划（示意）</h1>
      <p className="subtitle">
        选择人生目标，输入目标金额与年限，系统将给出储蓄 + 理财组合方案（当前页面为前端展示雏形）。
      </p>

      <div className="card">
        <h2>选择你的目标</h2>
        <div className="options-row">
          <button className="tag">5年后买房首付</button>
          <button className="tag">子女教育金</button>
          <button className="tag">退休养老</button>
          <button className="tag">大额旅行</button>
        </div>

        <div className="form top-gap">
          <label>
            目标金额（元）
            <input type="number" placeholder="例如：300000" />
          </label>
          <label>
            目标年限（年）
            <input type="number" placeholder="例如：5" />
          </label>
          <button type="button" className="btn primary full-width">
            生成规划方案（示意）
          </button>
        </div>
      </div>

      <div className="grid-2 top-gap">
        <div className="card">
          <h2>每月需投入金额（示例）</h2>
          <p className="highlight-number">约 4,800 元 / 月</p>
          <p className="hint">
            按假设年化收益率 4.0% 进行复利试算，实际收益以产品表现为准。
          </p>
        </div>

        <div className="card">
          <h2>建议组合结构（示例）</h2>
          <ul className="info-list small">
            <li>
              <span>货币基金</span>
              <span>20%</span>
            </li>
            <li>
              <span>银行理财</span>
              <span>50%</span>
            </li>
            <li>
              <span>债券/混合基金</span>
              <span>30%</span>
            </li>
          </ul>
          <p className="hint">
            模拟收益不代表实际收益，仅供测算参考，不构成投资建议。
          </p>
        </div>
      </div>
    </div>
  );
}

