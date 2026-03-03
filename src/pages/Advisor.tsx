import { useState } from "react";
import { Link } from "react-router-dom";

type RiskLevel = "PR1" | "PR2" | "PR3" | "PR4" | "PR5";

interface AssessmentResult {
  level: RiskLevel;
  profile: string;
  suggestion: string;
}

interface ProductCard {
  id: string;
  name: string;
  riskLevel: RiskLevel;
  duration: string;
  yield: string;
  sharpe: number;
}

export default function Advisor() {
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  const mockProducts: ProductCard[] = [
    {
      id: "p1",
      name: "稳健增盈理财A",
      riskLevel: "PR2",
      duration: "90天",
      yield: "3.2% ~ 3.8%",
      sharpe: 0.8
    },
    {
      id: "p2",
      name: "成长稳健组合B",
      riskLevel: "PR3",
      duration: "365天",
      yield: "4.0% ~ 5.2%",
      sharpe: 0.9
    },
    {
      id: "p3",
      name: "进取策略理财C",
      riskLevel: "PR4",
      duration: "730天",
      yield: "5.5% ~ 7.0%",
      sharpe: 1.1
    }
  ];

  function handleSubmitAssessment() {
    // 静态演示：实际应根据表单答案计算
    setResult({
      level: "PR3",
      profile: "成长探险家",
      suggestion: "现金类 20% · 银行理财 50% · 债券/混合基金 30%"
    });
  }

  function toggleSelect(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(0, 3)
    );
  }

  const selectedProducts = mockProducts.filter((p) => selected.includes(p.id));

  return (
    <div className="page">
      <Link to="/" className="back-link">← 返回首页</Link>
      <h1>AI理财顾问</h1>

      <div className="grid-2">
        <div className="card">
          <h2>风险测评（互动问答）</h2>
          <p className="subtitle">
            通过 2~3 分钟的情景问答，刻画你的风险承受能力与投资偏好。
          </p>

          <div className="question-block">
            <h3>1. 你的投资经验大约有多久？</h3>
            <div className="options-row">
              <button className="tag">几乎没有</button>
              <button className="tag">1~3年</button>
              <button className="tag">3年以上</button>
            </div>
          </div>

          <div className="question-block">
            <h3>2. 如果你投资的产品浮亏 10%，你会怎么做？</h3>
            <div className="options-row">
              <button className="tag">立即卖出止损</button>
              <button className="tag">继续持有观察</button>
              <button className="tag">逢低补仓</button>
            </div>
          </div>

          <div className="question-block">
            <h3>3. 你更看重哪一点？</h3>
            <div className="options-row">
              <button className="tag">本金安全</button>
              <button className="tag">稳健增值</button>
              <button className="tag">获取更高收益</button>
            </div>
          </div>

          <button className="btn primary full-width" onClick={handleSubmitAssessment}>
            生成我的风险等级
          </button>
        </div>

        <div className="card">
          <h2>测评结果与资产建议</h2>
          {result ? (
            <>
              <p>
                风险等级：
                <strong>
                  {result.level === "PR1" && "低风险"}
                  {result.level === "PR2" && "中低风险"}
                  {result.level === "PR3" && "中风险"}
                  {result.level === "PR4" && "中高风险"}
                  {result.level === "PR5" && "高风险"}
                </strong>
              </p>
              <p>
                投资者画像：<strong>{result.profile}</strong>
              </p>
              <p>推荐资产配置：{result.suggestion}</p>
              <p className="hint">
                以上结果基于你当前的回答，不构成投资建议。如你的收入情况、负债水平发生较大变化，请重新测评。
              </p>
            </>
          ) : (
            <p className="placeholder">提交测评后，将在此展示你的专属画像。</p>
          )}
        </div>
      </div>

      <section className="top-gap">
        <h2>为你匹配的理财产品</h2>
        <p className="subtitle">
          基于你的风险等级与流动性偏好，从产品库中筛选出的候选列表（演示数据）。
        </p>
        <div className="card-list">
          {mockProducts.map((product) => (
            <div key={product.id} className="card product-card">
              <div className="product-header">
                <h3>{product.name}</h3>
                <span className={`chip risk ${product.riskLevel.toLowerCase()}`}>
                  {product.riskLevel === "PR1" && "低风险"}
                  {product.riskLevel === "PR2" && "中低风险"}
                  {product.riskLevel === "PR3" && "中风险"}
                  {product.riskLevel === "PR4" && "中高风险"}
                  {product.riskLevel === "PR5" && "高风险"}
                </span>
              </div>
              <ul className="info-list small">
                <li>
                  <span>期限</span>
                  <span>{product.duration}</span>
                </li>
                <li>
                  <span>业绩比较基准</span>
                  <span>{product.yield}</span>
                </li>
                <li>
                  <span>夏普比率</span>
                  <span>{product.sharpe.toFixed(2)}</span>
                </li>
              </ul>
              <div className="product-actions">
                <button
                  className={`btn small ${selected.includes(product.id) ? "secondary" : "ghost"}`}
                  onClick={() => toggleSelect(product.id)}
                >
                  {selected.includes(product.id) ? "已加入对比" : "加入对比"}
                </button>
                <button className="btn small primary">前往购买入口</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedProducts.length >= 2 && (
        <section className="top-gap">
          <h2>灵魂三问 · 产品对比</h2>
          <p className="subtitle">
            从风险、流动性、收益三个维度帮助你在 2~3
            款产品中做出最终决策（演示版数值为示例）。
          </p>
          <div className="compare-table card">
            <table>
              <thead>
                <tr>
                  <th>维度</th>
                  {selectedProducts.map((p) => (
                    <th key={p.id}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>风险</td>
                  {selectedProducts.map((p) => (
                    <td key={p.id}>
                      {p.riskLevel === "PR1" && "低风险"}
                      {p.riskLevel === "PR2" && "中低风险"}
                      {p.riskLevel === "PR3" && "中风险"}
                      {p.riskLevel === "PR4" && "中高风险"}
                      {p.riskLevel === "PR5" && "高风险"}
                      （示例最大回撤 5%~15%）
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>流动性</td>
                  {selectedProducts.map((p) => (
                    <td key={p.id}>锁定期与赎回规则示意</td>
                  ))}
                </tr>
                <tr>
                  <td>收益</td>
                  {selectedProducts.map((p) => (
                    <td key={p.id}>{p.yield}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

