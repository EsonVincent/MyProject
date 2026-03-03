import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

const MAX_COMPARE = 4;

export default function ProductSearch() {
  const [keyword, setKeyword] = useState("");
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= MAX_COMPARE
          ? prev
          : [...prev, id]
    );
  };

  const compareProducts = useMemo(
    () => products.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const filtered = useMemo(() => {
    const k = keyword.trim().toLowerCase();
    if (!k) return products;
    return products.filter((p) => {
      const name = p.name.toLowerCase();
      const code = p.productCode.toLowerCase();
      const pid = p.productId.toLowerCase();
      const issuer = p.issuer.toLowerCase();
      return (
        name.includes(k) ||
        code.includes(k) ||
        pid.includes(k) ||
        issuer.includes(k)
      );
    });
  }, [keyword]);

  return (
    <div className="page product-search-page">
      <section className="hero">
        <h1>理财产品查询</h1>
        <p>
          支持通过
          <strong> 产品名称 / 产品代码 / 产品编码 </strong>
          查询示例银行理财产品，并查看详细信息。
        </p>
        <div className="product-search-input-wrap">
          <input
            type="text"
            className="product-search-input"
            placeholder="请输入产品名称、产品代码或产品编码，如：稳健增盈、000001、BANK-LC-0001..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
      </section>

      <section className="home-section">
        <h2 className="home-section-title">查询结果</h2>
        <div className="product-search-list">
          {filtered.length === 0 ? (
            <p className="placeholder">暂无匹配产品，请尝试更换关键词。</p>
          ) : (
            filtered.map((p) => (
              <div key={p.id} className="product-search-card-wrap">
                <button
                  type="button"
                  className={`btn compare-btn ${compareIds.includes(p.id) ? "active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleCompare(p.id);
                  }}
                  title={compareIds.includes(p.id) ? "取消对比" : "加入对比"}
                >
                  {compareIds.includes(p.id) ? "已选" : "对比"}
                </button>
                <Link
                  to={`/product/${p.id}`}
                  state={{ from: "search" }}
                  className="product-search-link"
                >
                  <div className="card product-search-card">
                  <div className="product-search-header">
                    <div>
                      <h3 className="product-search-name">{p.name}</h3>
                      <p className="product-search-issuer">{p.issuer}</p>
                    </div>
                    <span className={`chip risk pr${p.riskLevel.replace("PR", "")}`}>
                      {p.riskLabel}
                    </span>
                  </div>

                  <div className="product-search-meta">
                    <div className="meta-item">
                      <span className="label">产品代码</span>
                      <span className="value code">{p.productCode}</span>
                    </div>
                    <div className="meta-item">
                      <span className="label">产品编码</span>
                      <span className="value code">{p.productId}</span>
                    </div>
                    <div className="meta-item">
                      <span className="label">业绩比较基准</span>
                      <span className="value yield">{p.yield}</span>
                    </div>
                    <div className="meta-item">
                      <span className="label">期限</span>
                      <span className="value">{p.duration}</span>
                    </div>
                    <div className="meta-item">
                      <span className="label">起购</span>
                      <span className="value">{p.minAmount}</span>
                    </div>
                  </div>

                  <span className="view-detail">查看产品详情 →</span>
                </div>
              </Link>
            </div>
            ))
          )}
        </div>
      </section>

      {compareProducts.length >= 2 && (
        <section className="home-section product-compare-section">
          <h2 className="home-section-title">
            产品对比
            <span className="compare-hint">（最多可选 {MAX_COMPARE} 个产品）</span>
          </h2>
          <div className="card product-compare-card">
            <div className="product-compare-table-wrap">
              <table className="product-compare-table">
                <thead>
                  <tr>
                    <th className="compare-label-col">对比项</th>
                    {compareProducts.map((p) => (
                      <th key={p.id} className="compare-product-col">
                        <div className="compare-product-header">
                          <span className="compare-product-name">{p.name}</span>
                          <button
                            type="button"
                            className="compare-remove-btn"
                            onClick={() => toggleCompare(p.id)}
                            title="移除对比"
                          >
                            ×
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="compare-label-col">产品代码</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="compare-product-col">{p.productCode}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="compare-label-col">发行机构</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="compare-product-col">{p.issuer}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="compare-label-col">业绩比较基准</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="compare-product-col compare-yield">{p.yield}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="compare-label-col">风险等级</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="compare-product-col">
                        <span className={`chip risk pr${p.riskLevel.replace("PR", "")}`}>
                          {p.riskLabel}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="compare-label-col">投资性质</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="compare-product-col">{p.investmentType}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="compare-label-col">产品期限</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="compare-product-col">{p.duration}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="compare-label-col">起购金额</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="compare-product-col">{p.minAmount}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="compare-label-col">费用结构</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="compare-product-col compare-desc">{p.feeStructure}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="compare-label-col">赎回规则</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="compare-product-col compare-desc">{p.redemptionRule}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="compare-detail-links">
              {compareProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  state={{ from: "search" }}
                  className="btn secondary small"
                >
                  查看 {p.name} 详情
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <p className="section-hint">
        本示例数据仅用于产品演示，不构成对任何真实理财产品的推荐或投资建议。
      </p>
    </div>
  );
}

