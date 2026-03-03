import { Link } from "react-router-dom";

export default function FinancialHealth() {
  return (
    <div className="page">
      <Link to="/" className="back-link">← 返回首页</Link>
      <h1>财务健康诊断</h1>
      <p className="subtitle">
        手动录入你的资产与负债，系统将为你生成简单的财务概览与健康评分。
      </p>

      <div className="grid-2">
        <div className="card">
          <h2>资产录入</h2>
          <form className="form">
            <label>
              资产名称
              <input placeholder="如：工资卡、余额宝、理财A款" />
            </label>
            <label>
              金额（元）
              <input type="number" placeholder="请输入金额" />
            </label>
            <label>
              类型
              <select>
                <option>现金及活期</option>
                <option>银行理财</option>
                <option>基金</option>
                <option>保险</option>
                <option>其他</option>
              </select>
            </label>
            <button type="button" className="btn primary full-width">
              添加资产（示意）
            </button>
          </form>
        </div>

        <div className="card">
          <h2>负债录入</h2>
          <form className="form">
            <label>
              负债名称
              <input placeholder="如：房贷、车贷、消费贷" />
            </label>
            <label>
              剩余金额（元）
              <input type="number" placeholder="请输入金额" />
            </label>
            <button type="button" className="btn secondary full-width">
              添加负债（示意）
            </button>
          </form>
        </div>
      </div>

      <div className="grid-2 top-gap">
        <div className="card">
          <h2>本月财务概览（示例数据）</h2>
          <ul className="info-list">
            <li>
              <span>总资产</span>
              <span>350,000 元</span>
            </li>
            <li>
              <span>总负债</span>
              <span>180,000 元</span>
            </li>
            <li>
              <span>净资产</span>
              <span>170,000 元</span>
            </li>
            <li>
              <span>负债收入比</span>
              <span>45%</span>
            </li>
          </ul>
        </div>

        <div className="card">
          <h2>财务健康评分（示意）</h2>
          <p className="health-score">78 / 100</p>
          <p>
            你已经拥有约 4
            个月的应急资金，整体杠杆水平可控。建议逐步增加流动性较好的短期理财，提升闲置资金利用率。
          </p>
          <p className="hint">
            评分仅为模型测算结果，不构成任何形式的投资或信贷建议。
          </p>
        </div>
      </div>
    </div>
  );
}

