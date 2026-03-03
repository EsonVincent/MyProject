import { useState } from "react";
import { Link } from "react-router-dom";

interface ParsedProduct {
  name: string;
  type: string;
  benchmark: string;
  duration: string;
  riskLevel: string;
  minAmount: string;
  fee: string;
  summary: string;
  riskNotes: string[];
}

export default function ProductInsight() {
  const [parsed, setParsed] = useState<ParsedProduct | null>(null);

  function handleMockParse() {
    // 这里是静态演示，后端接好 OCR/NLP 接口后改为实际调用
    setParsed({
      name: "稳健增盈理财A款",
      type: "固定收益类",
      benchmark: "3.5% ~ 4.2%（非保本浮动收益）",
      duration: "365天（锁定期180天）",
      riskLevel: "PR3 中风险",
      minAmount: "1,000 元起投，1,000 元递增",
      fee: "申购费 0，赎回费 0.5%（持有不足180天）",
      summary:
        "适合风险承受能力中等、资金一年内无需大额动用的用户，以稳健增值为主要目标。",
      riskNotes: [
        "本产品不承诺保本保收益，存在本金亏损可能。",
        "产品收益与市场利率、投资标的信用状况相关。",
        "提前赎回可能导致实际收益低于预期。"
      ]
    });
  }

  return (
    <div className="page">
      <Link to="/" className="back-link">← 返回首页</Link>
      <h1 className="page-title-center">智能产品解读</h1>
      <p className="subtitle">
        从微信、QQ 聊天文件、手机相册或本地存储中选择银行理财说明书（PDF / 图片），AI 帮你提取关键要素并生成通俗易懂的摘要。
      </p>

      <div className="card upload-card">
        <div className="upload-area">
          <p>点击选择来自微信 / QQ / 手机存储的 PDF 或图片文件</p>
          <input type="file" accept=".pdf,image/*" />
        </div>
        <button className="btn primary" onClick={handleMockParse}>
          模拟解析一份示例说明书
        </button>
        <p className="hint">
          解析失败时，将引导你手动补充关键信息，并可一键反馈。
        </p>
      </div>

      {parsed && (
        <div className="grid-2 top-gap">
          <div className="card">
            <h2>产品要素摘要</h2>
            <ul className="info-list">
              <li>
                <span>产品名称</span>
                <span>{parsed.name}</span>
              </li>
              <li>
                <span>产品类型</span>
                <span>{parsed.type}</span>
              </li>
              <li>
                <span>业绩比较基准 / 历史年化</span>
                <span>{parsed.benchmark}</span>
              </li>
              <li>
                <span>锁定期 / 持有期限</span>
                <span>{parsed.duration}</span>
              </li>
              <li>
                <span>风险等级</span>
                <span>{parsed.riskLevel}</span>
              </li>
              <li>
                <span>起购金额</span>
                <span>{parsed.minAmount}</span>
              </li>
              <li>
                <span>费用结构</span>
                <span>{parsed.fee}</span>
              </li>
            </ul>
          </div>

          <div className="card">
            <h2>三分钟读懂</h2>
            <p>{parsed.summary}</p>

            <h3>需要特别注意的风险</h3>
            <ul className="risk-list">
              {parsed.riskNotes.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>

            <button className="btn secondary full-width">
              听不懂？点这里解释专业术语
            </button>

            <button className="btn ghost full-width">
              针对该产品问 AI
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

