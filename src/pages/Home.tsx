import { Link } from "react-router-dom";
import { products } from "../data/products";
import type { DragEvent } from "react";
import { FEATURE_CONFIG, type FeatureId } from "../navigationConfig";

interface HomeProps {
  quickFeatures: FeatureId[];
  onQuickDragStart: (e: DragEvent, id: FeatureId) => void;
  onQuickDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onQuickDrop: (e: DragEvent<HTMLDivElement>) => void;
}

export default function Home({
  quickFeatures,
  onQuickDragStart,
  onQuickDragOver,
  onQuickDrop,
}: HomeProps) {
  return (
    <div className="page home-page">
      <section className="hero">
        <h1>口袋里的理财专家</h1>
        <p>用 AI 帮你看懂、会选、敢买理财产品。</p>
        <div className="hero-actions">
          <Link to="/insight" className="btn primary">
            上传说明书 · 智能解读
          </Link>
          <Link to="/advisor" className="btn secondary">
            开始风险测评
          </Link>
        </div>
      </section>

      <section className="home-section quick-entry">
        <h2 className="home-section-title">快捷入口</h2>
        <div
          className="quick-entry-grid"
          onDragOver={onQuickDragOver}
          onDrop={onQuickDrop}
        >
          {quickFeatures.map((id) => {
            const conf = FEATURE_CONFIG[id];
            return (
              <Link
                key={id}
                to={conf.path}
                className="card quick-entry-card"
                draggable
                onDragStart={(e) => onQuickDragStart(e, id)}
              >
                <span className="quick-entry-icon">{conf.icon}</span>
                <span className="quick-entry-title">{conf.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="home-section leaderboard-section">
        <div className="section-header">
          <h2 className="home-section-title">银行理财风云榜</h2>
          <p className="section-desc">点击产品查看收益曲线及详细信息</p>
        </div>
        <div className="leaderboard-list">
          {products.map((p, index) => (
            <Link key={p.id} to={`/product/${p.id}`} className="product-card-link">
              <div className="card product-card">
                <div className="product-card-header">
                  <div className="product-rank-badge">{index + 1}</div>
                  <h3>{p.name}</h3>
                  <span className={`chip risk pr${p.riskLevel.replace("PR", "")}`}>{p.riskLabel}</span>
                </div>
                <div className="product-card-body">
                  <div className="product-stat">
                    <span className="label">收益率</span>
                    <span className="value yield">{p.yield}</span>
                  </div>
                  <div className="product-stat">
                    <span className="label">投资性质</span>
                    <span className="value">{p.investmentType}</span>
                  </div>
                  <div className="product-stat">
                    <span className="label">期限</span>
                    <span className="value">{p.duration}</span>
                  </div>
                  <div className="product-stat">
                    <span className="label">起购</span>
                    <span className="value">{p.minAmount}</span>
                  </div>
                </div>
                <span className="view-detail">查看详情 →</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="section-hint">历史收益不代表未来表现，仅供参考。数据为演示数据。</p>
      </section>
    </div>
  );
}

