import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  time: string;
}

const formatProduct = (pName: string) => {
  return `【${pName}】\n`;
};

const mockReply = (input: string): string => {
  const t = input.trim();
  const lower = t.toLowerCase();

  // 1. 产品查询：按名称 / 代码 / 编码匹配
  if (/产品|理财|代码|编码|查一下|查询/.test(t)) {
    const matches = products.filter((p) => {
      const name = p.name.toLowerCase();
      return (
        name.includes(lower) ||
        t.includes(p.productCode) ||
        t.includes(p.productId)
      );
    });

    if (matches.length === 0) {
      return "没有在演示产品库中找到匹配的银行理财产品。你可以提供更完整的产品名称、产品代码或产品编码，我再帮你查。";
    }

    const head =
      matches.length === 1
        ? "根据你提供的信息，在演示产品库中为你找到 1 只产品：\n\n"
        : `根据你提供的信息，在演示产品库中为你找到 ${matches.length} 只相关产品：\n\n`;

    const body = matches
      .map((p, idx) => {
        return [
          `${idx + 1}. ${p.name}（${p.issuer}）`,
          `   - 产品代码：${p.productCode}，产品编码：${p.productId}`,
          `   - 风险等级：${p.riskLabel}（${p.riskLevel}）`,
          `   - 业绩比较基准：${p.yield}`,
          `   - 期限 / 锁定期：${p.duration}`,
          `   - 起购金额：${p.minAmount}`,
          `   - 费用结构：${p.feeStructure}`,
          `   - 赎回规则：${p.redemptionRule}`,
        ].join("\n");
      })
      .join("\n\n");

    return (
      head +
      body +
      "\n\n以上为演示数据，仅用于产品信息展示，不构成对任何真实产品的推荐或投资建议。"
    );
  }

  // 2. 生成理财投资报告
  if (/投资报告|理财报告|资产报告|配置建议/.test(t)) {
    return [
      "这是基于演示数据生成的一份示例理财投资报告，仅供产品展示：\n",
      "一、风险承受能力与画像（示例）",
      " - 风险承受能力：中等偏上（可接受一定净值波动，追求中长期稳健增值）",
      " - 投资期限：3~5 年，资金以中长期目标为主",
      " - 流动性需求：预留 3~6 个月生活应急金，其余资金可阶段性锁定",
      "",
      "二、资产配置建议（示例结构）",
      " - 20% 现金管理及货币类：用于应急及短期支出",
      " - 40% 银行固收+理财（PR1~PR2）：获取稳定利息收入，控制回撤",
      " - 30% 混合类 / 固收+ 理财（PR3）：兼顾收益与波动",
      " - 10% 权益偏多理财或基金组合（PR4）：作为进取卫星仓，控制整体仓位",
      "",
      "三、产品示例组合（基于本 Demo 产品库）",
      " - 稳健仓：安心稳健理财D（低风险，短期限，适合作为流动性和打底仓）",
      " - 收益增强仓：成长稳健组合B、优选增强理财E（中风险，锁定期适中）",
      " - 进取仓：进取策略理财C（中高风险，仅建议小比例配置）",
      "",
      "四、风险提示",
      " - 净值型理财不承诺保本保收益，可能出现本金回撤",
      " - 过往业绩不代表未来表现，任何收益测算都仅供参考",
      " - 配置前建议先完成风险测评，并结合家庭收支、负债情况重新评估风险承受能力",
      "",
      "【重要声明】以上内容为示例投资报告，仅用于产品演示，不构成投资建议或收益承诺。"
    ].join("\n");
  }

  // 3. 像投资经理一样给出理财建议
  if (/怎么理财|理财建议|怎么配置|买什么|存哪里|怎么投/.test(t)) {
    return [
      "可以按“先安全、再收益、最后进取”的思路来规划（示例建议）：",
      "",
      "1）先做安全垫",
      " - 预留 3~6 个月生活支出的应急资金，可放在活期、货币基金或现金管理类理财中，保证随用随取。",
      "",
      "2）中短期资金（1 年内可能用到）",
      " - 以 PR1~PR2 等级的低风险、短期限理财或定期存款为主，重点关注流动性和赎回规则。",
      "",
      "3）中长期资金（3 年以上不用的钱）",
      " - 可适度提高收益目标，搭配 PR2~PR3 的固收+ / 混合类理财，注意分散机构和产品期限。",
      "",
      "4）进取仓（小比例）",
      " - 若风险承受能力较强，可用 10% 左右仓位配置中高风险（PR4）理财或基金组合，做好长期持有准备。",
      "",
      "在具体产品选择上，建议你：",
      " - 先在「AI顾问」中完成风险测评，明确自己的风险等级；",
      " - 再在「银行理财风云榜」与「查产品」中，对比不同产品的风险等级、期限、收益区间、起购金额和赎回规则；",
      " - 不要把所有资金压在单一产品或单一机构上，避免集中度过高。",
      "",
      "本回复基于演示数据，仅为一般性理财思路，不构成针对你的个人投资建议。"
    ].join("\n");
  }

  // 4. 通用规则问答
  if (/风险|PR|等级/.test(t)) {
    return "银行理财产品风险等级一般为 PR1～PR5：PR1 低风险、PR2 中低风险、PR3 中风险、PR4 中高风险、PR5 高风险。购买前应完成风险测评，并确保产品风险与自身承受能力匹配。";
  }
  if (/收益|年化|收益率/.test(t)) {
    return "理财产品披露的业绩比较基准或历史年化收益率仅供参考，不代表实际到手收益。净值型理财不保本，产品净值会随市场波动上下浮动。";
  }
  if (/期限|锁定期|赎回/.test(t)) {
    return "多数理财产品会设置锁定期，锁定期内通常不支持赎回；到期或开放期才可以赎回或转换。部分产品支持提前赎回，但可能收取一定费用或影响收益，具体以产品说明书为准。";
  }
  if (/起购|门槛|多少钱/.test(t)) {
    return "银行理财起购金额常见为 1 万元，部分现金管理类或活期理财可能 1 元起购；大额存单、部分结构性产品起点更高。具体要求需查看对应产品说明书。";
  }
  if (/净值|净值型/.test(t)) {
    return "净值型理财按“份额净值”计价，不承诺保本保收益，净值随市场波动可能上涨或下跌。适合接受一定波动、以中长期持有为主的投资者。";
  }

  return [
    "您好，我是银行理财智能助手，可以帮你：",
    " - 查询本 Demo 中的示例银行理财产品（按名称 / 产品代码 / 产品编码）",
    " - 生成示例版的理财投资报告和资产配置思路",
    " - 像投资经理一样，从安全性、流动性和收益性角度给出理财建议",
    "",
    "你可以这样提问：",
    " - “帮我查一下稳健增盈理财A款这只产品”",
    " - “生成一份理财投资报告”",
    " - “我风险承受能力一般，给一些理财配置建议”",
    "",
    "本助手基于演示数据进行回答，所有内容仅供参考，不构成投资建议或收益承诺。"
  ].join("\n");
};

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      role: "assistant",
      content: "您好，我是银行理财智能助手。您可以咨询银行理财、风险等级、产品收益、期限赎回等问题。",
      time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      const reply = mockReply(text);
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: reply,
        time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    }, 600);
  };

  return (
    <div className="page assistant-page">
      <Link to="/" className="back-link">← 返回首页</Link>
      <div className="assistant-header">
        <h1 className="page-title-center">智能助手</h1>
        <p className="subtitle">咨询银行理财相关问题</p>
      </div>

      <div className="chat-list" ref={listRef}>
        {messages.map((m) => (
          <div key={m.id} className={`chat-item chat-item--${m.role}`}>
            <div className="chat-bubble">
              <p className="chat-content">{m.content}</p>
              <span className="chat-time">{m.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="chat-input-wrap">
        <input
          type="text"
          className="chat-input"
          placeholder="输入问题，如：风险等级、收益、期限..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button type="button" className="btn primary chat-send" onClick={send}>
          发送
        </button>
      </div>

      <p className="assistant-disclaimer">智能回复仅供参考，不构成投资建议。</p>
    </div>
  );
}
