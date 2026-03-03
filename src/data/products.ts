export interface Product {
  id: string;
  name: string;
  /** 产品代码（对客可见） */
  productCode: string;
  /** 产品编码（内部识别号，示例） */
  productId: string;
  issuer: string;
  yield: string;
  riskLevel: string;
  riskLabel: string;
  investmentType: string;
  duration: string;
  minAmount: string;
  revenueCurve: number[]; // 近12个月累计收益（%）
  description: string;
  feeStructure: string;
  redemptionRule: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "稳健增盈理财A款",
    productCode: "000001",
    productId: "BANK-LC-0001",
    issuer: "某股份制银行",
    yield: "3.2% ~ 3.8%",
    riskLevel: "PR2",
    riskLabel: "中低风险",
    investmentType: "固定收益类",
    duration: "90天",
    minAmount: "1万元起",
    revenueCurve: [0.08, 0.18, 0.28, 0.38, 0.48, 0.58, 0.68, 0.78, 0.88, 0.98, 1.08, 1.18],
    description: "主要投资于货币市场工具、同业存单及高等级信用债，追求稳健收益。",
    feeStructure: "申购费0，赎回费0.5%（持有不足90天）",
    redemptionRule: "到期自动赎回，支持提前赎回（按规则收取费用）"
  },
  {
    id: "p2",
    name: "成长稳健组合B",
    productCode: "000002",
    productId: "BANK-LC-0002",
    issuer: "某国有大行",
    yield: "4.0% ~ 5.2%",
    riskLevel: "PR3",
    riskLabel: "中风险",
    investmentType: "混合类",
    duration: "365天",
    minAmount: "1万元起",
    revenueCurve: [0.15, 0.35, 0.55, 0.72, 0.95, 1.18, 1.42, 1.65, 1.92, 2.18, 2.45, 2.78],
    description: "配置债券、非标资产及部分权益类资产，兼顾收益与流动性。",
    feeStructure: "申购费0，托管费0.1%/年，赎回费0.3%（持有不足180天）",
    redemptionRule: "锁定期180天，到期后可继续持有或赎回"
  },
  {
    id: "p3",
    name: "进取策略理财C",
    productCode: "000003",
    productId: "BANK-LC-0003",
    issuer: "某城商行",
    yield: "5.5% ~ 7.0%",
    riskLevel: "PR4",
    riskLabel: "中高风险",
    investmentType: "权益类",
    duration: "730天",
    minAmount: "5万元起",
    revenueCurve: [0.2, 0.5, 0.75, 1.0, 1.35, 1.7, 2.0, 2.4, 2.8, 3.2, 3.5, 4.2],
    description: "投资于权益类资产比例较高，追求较高收益，适合风险承受能力较强的投资者。",
    feeStructure: "申购费0，托管费0.15%/年，超额收益分成20%",
    redemptionRule: "锁定期365天，满期后每个开放日可赎回"
  },
  {
    id: "p4",
    name: "安心稳健理财D",
    productCode: "000004",
    productId: "BANK-LC-0004",
    issuer: "某股份制银行",
    yield: "2.8% ~ 3.2%",
    riskLevel: "PR1",
    riskLabel: "低风险",
    investmentType: "固定收益类",
    duration: "30天",
    minAmount: "1000元起",
    revenueCurve: [0.03, 0.07, 0.1, 0.14, 0.18, 0.22, 0.25, 0.29, 0.33, 0.36, 0.4, 0.44],
    description: "主要投资于货币市场工具及同业存单，流动性好，风险极低。",
    feeStructure: "申购费0，赎回费0",
    redemptionRule: "T+1到账，支持每日赎回"
  },
  {
    id: "p5",
    name: "优选增强理财E",
    productCode: "000005",
    productId: "BANK-LC-0005",
    issuer: "某国有大行",
    yield: "4.5% ~ 5.5%",
    riskLevel: "PR3",
    riskLabel: "中风险",
    investmentType: "混合类",
    duration: "180天",
    minAmount: "1万元起",
    revenueCurve: [0.12, 0.28, 0.45, 0.62, 0.8, 1.0, 1.2, 1.42, 1.65, 1.9, 2.15, 2.5],
    description: "债券+非标+少量权益配置，追求稳健增值。",
    feeStructure: "申购费0，托管费0.08%/年，赎回费0.2%",
    redemptionRule: "锁定期90天，到期后T+1赎回"
  }
];
