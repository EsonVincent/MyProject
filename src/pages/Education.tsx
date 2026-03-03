import { useState } from "react";
import { Link } from "react-router-dom";

const videoExamples = [
  {
    id: 1,
    title: "什么是净值型理财？",
    desc: "了解净值型理财与预期收益型理财的区别",
    poster: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    embed: "https://player.bilibili.com/player.html?bvid=BV1Lj9tY5EGx&page=1&high_quality=1&autoplay=0",
  },
  {
    id: 2,
    title: "基金定投怎么选？",
    desc: "沪深300指数基金定投筛选与配置方法",
    poster: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    embed: "https://player.bilibili.com/player.html?bvid=BV1y541147dd&page=1&high_quality=1&autoplay=0",
  },
  {
    id: 3,
    title: "银行存款利率对比",
    desc: "5年期存款利率排行榜，合理配置闲置资金",
    poster: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    embed: "https://player.bilibili.com/player.html?bvid=BV1cn3YzMEu3&page=1&high_quality=1&autoplay=0",
  },
  {
    id: 4,
    title: "20万存银行一年利息多少？",
    desc: "邮储银行等大行存款利率参考",
    poster: "https://images.pexels.com/photos/534229/pexels-photo-534229.jpeg?w=800",
    embed: "https://player.bilibili.com/player.html?bvid=BV1tjNGeEEsV&page=1&high_quality=1&autoplay=0",
  },
];

export default function Education() {
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);

  return (
    <div className="page">
      <Link to="/" className="back-link">← 返回首页</Link>
      <h1>投资者教育中心</h1>
      <p className="subtitle">
        通过短视频、漫画和互动问答，帮助你逐步建立正确的理财观念与风险意识。
      </p>

      <section className="education-video-section top-gap">
        <h2>视频示例</h2>
        <div className="video-example-list">
          {videoExamples.map((v) => (
            <div key={v.id} className="card video-example-card">
              <div
                className="video-embed-wrap"
                onClick={() => setActiveVideoId(activeVideoId === v.id ? null : v.id)}
              >
                {activeVideoId === v.id ? (
                  <iframe
                    className="video-embed"
                    src={v.embed.replace("autoplay=0", "autoplay=1")}
                    title={v.title}
                    allowFullScreen
                  />
                ) : (
                  <div
                    className="video-poster"
                    style={{ backgroundImage: `url(${v.poster})` }}
                  >
                    <span className="video-play-icon">▶</span>
                    <span className="video-play-text">点击播放</span>
                  </div>
                )}
              </div>
              <h3>{v.title}</h3>
              <p className="video-example-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid-3 top-gap">
        <div className="card">
          <h2>一分钟短视频</h2>
          <p>产品概念解释、防骗指南等轻量内容形式。</p>
          <div className="video-placeholder">更多短视频内容持续上线中</div>
        </div>

        <div className="card">
          <h2>互动答题</h2>
          <p>通过问答闯关赢积分，检测你的理财知识掌握情况。</p>
          <button className="btn secondary full-width">开始答题（示意）</button>
        </div>
      </section>

      <section className="top-gap">
        <h2>为你推荐的学习主题（示例）</h2>
        <ul className="tag-list">
          <li className="tag">什么是净值型理财？</li>
          <li className="tag">保本与非保本有什么区别？</li>
          <li className="tag">如何识别“保本高收益”骗局？</li>
          <li className="tag">应急资金应该放在哪里？</li>
        </ul>
      </section>
    </div>
  );
}

