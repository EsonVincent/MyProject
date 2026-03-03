import { useState } from "react";

interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  date: string;
  tags: string[];
}

const mockArticles: Article[] = [
  {
    id: "1",
    title: "净值型理财与预期收益型理财有什么区别？",
    summary: "净值型理财不承诺保本保收益，产品净值随市场波动；预期收益型有预期收益率参考，但资管新规后已逐渐退出。",
    content:
      "净值型理财是资管新规后银行理财的主流形态，不再承诺保本保收益，产品净值会随市场波动而上下浮动，投资者需要自行承担盈亏。\n\n预期收益型理财则通常会给出一个预期年化收益率，过去更多以“保本保收益”口径销售，但在新规落地后逐步退出历史舞台，只在少数存量产品中保留。\n\n简单理解：净值型更透明、长期更有利于投资者权益，但短期看起来“更容易亏钱”；预期收益型看起来更稳，却容易让人产生刚性兑付的错觉。",
    category: "产品解读",
    date: "2025-03-01",
    tags: ["净值型", "预期收益", "资管新规"],
  },
  {
    id: "2",
    title: "银行理财产品风险等级 PR1～PR5 详解",
    summary:
      "PR1 低风险、PR2 中低风险、PR3 中风险、PR4 中高风险、PR5 高风险，购买前需完成风险测评匹配。",
    content:
      "银行理财产品通常采用 PR1～PR5 的风险等级体系，其中 PR1 为低风险，以现金管理类、货币类产品为主；PR2 为中低风险，多为短久期固收类产品；PR3 属于中风险，可能配置一定比例的权益或非标资产；PR4、PR5 风险更高，净值波动和回撤都可能更大。\n\n监管要求销售机构在销售前完成投资者风险测评，并确保产品风险等级与投资者承受能力相匹配。例如，风险承受能力为“稳健型”的客户，一般建议匹配 PR1～PR3 的产品。",
    category: "风险认知",
    date: "2025-02-28",
    tags: ["风险等级", "PR1", "PR5", "风险测评"],
  },
  {
    id: "3",
    title: "基金定投如何选择标的与周期？",
    summary:
      "可考虑宽基指数如沪深300、中证500，定投周期建议按月或按周，长期持有平滑波动。",
    content:
      "定投标的一般建议从宽基指数入手，例如沪深300、中证500等，覆盖面更广、单只股票风险被摊薄。对于新手投资者，可以优先考虑被动指数基金或相关理财产品。\n\n定投周期方面，按月或按周都可以，关键是“长期、持续、不频繁停扣”。短期市场波动难以预测，而长期来看，分批买入有助于平滑成本，降低一次性买入踩在高位的概率。",
    category: "投资策略",
    date: "2025-02-27",
    tags: ["定投", "基金", "沪深300"],
  },
  {
    id: "4",
    title: "银行存款利率对比：5年期大额存单哪家强？",
    summary:
      "国有大行、股份制银行、城商行利率差异明显，大额存单起存门槛多为20万，可货比三家。",
    content:
      "5 年期大额存单通常由各家银行自行定价，国有大行利率相对稳健，股份制银行和城商行有时会给出更有吸引力的利率以吸引资金。\n\n需要注意的是，大额存单的起存金额通常在 20 万元以上，流动性相对普通定期略差，中途支取往往按活期或靠档计息，提前支取会影响整体收益。",
    category: "存款理财",
    date: "2025-02-26",
    tags: ["存款", "利率", "大额存单"],
  },
  {
    id: "5",
    title: "如何识别「保本高收益」类理财骗局？",
    summary:
      "正规理财不承诺保本保息，警惕收益率明显偏离市场、无正规销售资质的机构。",
    content:
      "典型骗局往往以“保本高收益”“稳赚不赔”为卖点，承诺远高于同期限银行存款或理财的收益率，却无法提供清晰的底层资产和合规资质。\n\n识别要点包括：对方是否为持牌金融机构；是否通过正规渠道（如银行柜台、官方 App）销售；合同条款中是否写明“保本保息”等违规承诺；宣传材料中是否存在夸大收益、淡化风险的表述。",
    category: "防骗指南",
    date: "2025-02-25",
    tags: ["防骗", "保本", "高收益"],
  },
  {
    id: "6",
    title: "应急资金应该放在哪里？",
    summary:
      "建议预留3～6个月生活支出，可配置货币基金、现金管理类理财或活期存款，兼顾流动性。",
    content:
      "应急资金主要用于应对突发情况，如失业、疾病、家庭紧急支出等，首要目标是安全和流动性，而不是追求高收益。\n\n常见配置方式包括：活期存款、货币基金、现金管理类理财等，这类产品一般支持快速赎回或 T+0 / T+1 到账，既能略微提升收益，又不过分牺牲可用性。",
    category: "资产配置",
    date: "2025-02-24",
    tags: ["应急金", "流动性", "货币基金"],
  },
  {
    id: "7",
    title: "现金管理类理财与货币基金有什么区别？",
    summary:
      "两者都侧重流动性，现金管理类多为银行发行、T+0 或 T+1 赎回到账；货币基金多为基金公司发行。",
    content:
      "现金管理类理财通常由银行或理财子公司发行，底层多为同业存单、短久期债券等，支持随存随取或 T+0 / T+1 赎回到账，适合作为“增强版活期”。\n\n货币基金则由基金公司发行，投资标的类似，但申赎规则和收益表现会有所不同。两者在安全性上都相对较高，但都不属于存款，不受存款保险保障。",
    category: "产品解读",
    date: "2025-02-23",
    tags: ["现金管理", "货币基金", "流动性"],
  },
  {
    id: "8",
    title: "理财封闭期与开放期是什么意思？",
    summary:
      "封闭期内不可赎回，开放期可申购或赎回；购买前需了解产品开放频率与规则。",
    content:
      "很多净值型理财会设置封闭期和开放期。封闭期内通常不允许申购或赎回，产品经理可以更稳定地运作资产；开放期则允许投资者于指定日期或时间窗口内进行申购、赎回操作。\n\n购买前需要重点关注：封闭期有多长、开放频率是每月还是每季度、提前赎回是否有费用或折价等，以免在需要用钱时发现无法取出。",
    category: "产品解读",
    date: "2025-02-22",
    tags: ["封闭期", "开放期", "赎回"],
  },
];

export default function News() {
  const [active, setActive] = useState<Article | null>(null);

  return (
    <div className="page home-page">
      <section className="home-section">
        <h2 className="home-section-title">资讯列表</h2>
        <div className="news-list">
          {mockArticles.map((a) => (
            <button
              key={a.id}
              type="button"
              className="card news-card news-card-button"
              onClick={() => setActive(a)}
            >
              <div className="news-card-header">
                <span className="news-category">{a.category}</span>
                <span className="news-date">{a.date}</span>
              </div>
              <h3 className="news-title">{a.title}</h3>
              <p className="news-summary">{a.summary}</p>
              <div className="news-tags">
                {a.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>

      {active && (
        <div className="news-detail-backdrop" onClick={() => setActive(null)}>
          <div
            className="card news-detail-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="news-card-header">
              <span className="news-category">{active.category}</span>
              <span className="news-date">{active.date}</span>
            </div>
            <h2 className="news-title">{active.title}</h2>
            <div className="news-tags">
              {active.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <div className="news-detail-content">
              {active.content.split("\n\n").map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <button
              type="button"
              className="btn secondary full-width"
              onClick={() => setActive(null)}
            >
              返回资讯列表
            </button>
          </div>
        </div>
      )}

      <p className="section-hint">以上内容仅供参考，不构成投资建议。</p>
    </div>
  );
}
