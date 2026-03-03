import { useParams, Link, useLocation } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const product = products.find((p) => p.id === id);
  const fromSearch = location.state?.from === "search";

  if (!product) {
    return (
      <div className="page">
        <p>未找到该产品</p>
        <Link to="/">返回首页</Link>
      </div>
    );
  }

  const curve = product.revenueCurve;
  const maxVal = Math.max(...curve);
  const minVal = Math.min(...curve);
  const range = maxVal - minVal || 1;
  const pad = 0.1;
  const h = 180;
  const w = 320;

  const points = curve
    .map((v, i) => {
      const x = (i / (curve.length - 1)) * (w - 40) + 20;
      const y = h - 30 - ((v - minVal) / range) * (h - 50) * (1 - pad * 2) - (h - 50) * pad;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="page">
      <Link to={fromSearch ? "/search" : "/"} className="back-link" state={undefined}>
        ← {fromSearch ? "返回查产品" : "返回首页"}
      </Link>

      <div className="card product-detail-header">
        <h1>{product.name}</h1>
        <p className="issuer">{product.issuer}</p>
        <div className="detail-tags">
          <span className={`chip risk pr${product.riskLevel.replace("PR", "")}`}>
            {product.riskLabel}
          </span>
          <span className="chip">{product.investmentType}</span>
          <span className="chip">期限 {product.duration}</span>
          <span className="chip">起购 {product.minAmount}</span>
        </div>
        <p className="yield-highlight">业绩比较基准：{product.yield}</p>
      </div>

      <div className="card">
        <h2>近12个月累计收益曲线（%）</h2>
        <p className="subtitle">历史业绩不代表未来表现，仅供参考</p>
        <div className="chart-wrap">
          <svg viewBox={`0 0 ${w} ${h}`} className="revenue-chart">
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d9488" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon
              points={`20,${h - 30} ${points} ${w - 20},${h - 30}`}
              fill="url(#areaGrad)"
            />
            <polyline
              points={points}
              fill="none"
              stroke="#0d9488"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {curve.map((v, i) => {
              const x = (i / (curve.length - 1)) * (w - 40) + 20;
              const y = h - 30 - ((v - minVal) / range) * (h - 50) * (1 - pad * 2) - (h - 50) * pad;
              return (
                <circle key={i} cx={x} cy={y} r="3" fill="#0d9488" />
              );
            })}
          </svg>
          <div className="chart-labels">
            {["1月", "3月", "6月", "9月", "12月"].map((l, i) => (
              <span key={i}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h2>产品详细信息</h2>
        <ul className="info-list">
          <li>
            <span>产品名称</span>
            <span>{product.name}</span>
          </li>
          <li>
            <span>产品代码</span>
            <span>{product.productCode}</span>
          </li>
          <li>
            <span>产品编码</span>
            <span>{product.productId}</span>
          </li>
          <li>
            <span>发行机构</span>
            <span>{product.issuer}</span>
          </li>
          <li>
            <span>业绩比较基准</span>
            <span>{product.yield}</span>
          </li>
          <li>
            <span>风险等级</span>
            <span>{product.riskLabel}</span>
          </li>
          <li>
            <span>投资性质</span>
            <span>{product.investmentType}</span>
          </li>
          <li>
            <span>产品期限</span>
            <span>{product.duration}</span>
          </li>
          <li>
            <span>起购金额</span>
            <span>{product.minAmount}</span>
          </li>
          <li>
            <span>费用结构</span>
            <span>{product.feeStructure}</span>
          </li>
          <li>
            <span>赎回规则</span>
            <span>{product.redemptionRule}</span>
          </li>
        </ul>
        <p className="product-desc">{product.description}</p>
      </div>

      <p className="risk-disclaimer">
        本服务不构成投资建议，历史收益不代表未来表现，理财产品有风险，投资需谨慎。
      </p>
    </div>
  );
}
