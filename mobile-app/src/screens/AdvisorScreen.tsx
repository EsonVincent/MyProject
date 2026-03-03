import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function AdvisorScreen() {
  const products = [
    {
      id: "p1",
      name: "稳健增盈理财A",
      risk: "PR2",
      duration: "90天",
      yield: "3.2% ~ 3.8%"
    },
    {
      id: "p2",
      name: "成长稳健组合B",
      risk: "PR3",
      duration: "365天",
      yield: "4.0% ~ 5.2%"
    },
    {
      id: "p3",
      name: "进取策略理财C",
      risk: "PR4",
      duration: "730天",
      yield: "5.5% ~ 7.0%"
    }
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>AI 理财顾问</Text>

      <View style={styles.row}>
        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>风险测评（互动问答）</Text>
          <Text style={styles.subtitle}>
            通过 2~3 分钟的情景问答，刻画你的风险承受能力与投资偏好。
          </Text>

          <View style={styles.block}>
            <Text style={styles.qTitle}>1. 你的投资经验大约有多久？</Text>
            <View style={styles.chipsRow}>
              <Chip label="几乎没有" />
              <Chip label="1~3年" />
              <Chip label="3年以上" />
            </View>
          </View>

          <View style={styles.block}>
            <Text style={styles.qTitle}>2. 如果你投资的产品浮亏 10%，你会怎么做？</Text>
            <View style={styles.chipsRow}>
              <Chip label="立即卖出止损" />
              <Chip label="继续持有观察" />
              <Chip label="逢低补仓" />
            </View>
          </View>

          <View style={styles.block}>
            <Text style={styles.qTitle}>3. 你更看重哪一点？</Text>
            <View style={styles.chipsRow}>
              <Chip label="本金安全" />
              <Chip label="稳健增值" />
              <Chip label="获取更高收益" />
            </View>
          </View>

          <TouchableOpacity style={[styles.btn, styles.btnPrimary]}>
            <Text style={styles.btnPrimaryText}>生成我的风险等级（示意）</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>测评结果与资产建议（示例）</Text>
          <Text style={styles.body}>
            风险等级：<Text style={styles.highlight}>PR3</Text>
          </Text>
          <Text style={styles.body}>
            投资者画像：<Text style={styles.highlight}>成长探险家</Text>
          </Text>
          <Text style={styles.body}>
            推荐资产配置：现金类 20% · 银行理财 50% · 债券/混合基金 30%
          </Text>
          <Text style={styles.hint}>
            以上结果基于你当前的回答，不构成投资建议。如你的收入情况、负债水平发生较大变化，请重新测评。
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>为你匹配的理财产品（示意）</Text>
        {products.map((p) => (
          <View key={p.id} style={styles.productRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.productName}>{p.name}</Text>
              <Text style={styles.productMeta}>
                期限 {p.duration} · 业绩比较基准 {p.yield}
              </Text>
            </View>
            <View style={styles.riskTag}>
              <Text style={styles.riskText}>{p.risk}</Text>
            </View>
          </View>
        ))}
        <Text style={styles.hint}>
          实际接入后将根据你的风险等级、期限与流动性偏好动态匹配候选列表。
        </Text>
      </View>
    </ScrollView>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617"
  },
  content: {
    padding: 16,
    paddingBottom: 24
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#f9fafb",
    marginBottom: 8
  },
  row: {
    flexDirection: "column",
    rowGap: 10
  },
  card: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#374151"
  },
  flex: {
    flex: 1
  },
  cardTitle: {
    fontSize: 15,
    color: "#e5e7eb",
    fontWeight: "600",
    marginBottom: 4
  },
  subtitle: {
    fontSize: 13,
    color: "#9ca3af",
    marginBottom: 6
  },
  block: {
    marginTop: 6
  },
  qTitle: {
    fontSize: 13,
    color: "#e5e7eb",
    marginBottom: 4
  },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6
  },
  chip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#6b7280",
    backgroundColor: "#020617"
  },
  chipText: {
    fontSize: 12,
    color: "#e5e7eb"
  },
  btn: {
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10
  },
  btnPrimary: {
    backgroundColor: "#4f46e5"
  },
  btnPrimaryText: {
    fontSize: 13,
    color: "#f9fafb",
    fontWeight: "600"
  },
  body: {
    fontSize: 13,
    color: "#d1d5db",
    marginTop: 4
  },
  highlight: {
    fontWeight: "600",
    color: "#e5e7eb"
  },
  hint: {
    fontSize: 11,
    color: "#9ca3af",
    marginTop: 6
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#111827"
  },
  productName: {
    fontSize: 14,
    color: "#e5e7eb",
    fontWeight: "500"
  },
  productMeta: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 2
  },
  riskTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#facc15",
    backgroundColor: "#1e293b"
  },
  riskText: {
    fontSize: 11,
    color: "#facc15"
  }
});

