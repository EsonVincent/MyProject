import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function ProductInsightScreen() {
  const parsed = {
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
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>智能产品解读</Text>
      <Text style={styles.subtitle}>
        上传银行理财说明书（PDF / 图片），AI 帮你提取关键要素并生成通俗易懂的摘要。
      </Text>

      <View style={styles.card}>
        <View style={styles.uploadArea}>
          <Text style={styles.uploadText}>点击选择 PDF / 图片（示意）</Text>
        </View>
        <TouchableOpacity style={[styles.btn, styles.btnPrimary]}>
          <Text style={styles.btnPrimaryText}>解析一份示例说明书</Text>
        </TouchableOpacity>
        <Text style={styles.hint}>
          解析失败时，将引导你手动补充关键信息，并可一键反馈。
        </Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>产品要素摘要</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>产品名称</Text>
            <Text style={styles.infoValue}>{parsed.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>产品类型</Text>
            <Text style={styles.infoValue}>{parsed.type}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>业绩比较基准</Text>
            <Text style={styles.infoValue}>{parsed.benchmark}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>锁定期 / 期限</Text>
            <Text style={styles.infoValue}>{parsed.duration}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>风险等级</Text>
            <Text style={styles.infoValue}>{parsed.riskLevel}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>起购金额</Text>
            <Text style={styles.infoValue}>{parsed.minAmount}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>费用结构</Text>
            <Text style={styles.infoValue}>{parsed.fee}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>三分钟读懂</Text>
          <Text style={styles.bodyText}>{parsed.summary}</Text>
          <Text style={styles.sectionTitle}>需要特别注意的风险</Text>
          {parsed.riskNotes.map((note) => (
            <Text key={note} style={styles.bullet}>
              · {note}
            </Text>
          ))}
          <TouchableOpacity style={[styles.btn, styles.btnSecondary]}>
            <Text style={styles.btnSecondaryText}>听不懂？点这里解释专业术语</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnGhost]}>
            <Text style={styles.btnGhostText}>针对该产品问 AI</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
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
    color: "#f9fafb"
  },
  subtitle: {
    fontSize: 13,
    color: "#9ca3af",
    marginTop: 4,
    marginBottom: 8
  },
  card: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#374151",
    marginTop: 10
  },
  uploadArea: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderStyle: "dashed",
    borderColor: "#6b7280",
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10
  },
  uploadText: {
    fontSize: 13,
    color: "#9ca3af"
  },
  btn: {
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6
  },
  btnPrimary: {
    backgroundColor: "#4f46e5"
  },
  btnPrimaryText: {
    fontSize: 13,
    color: "#f9fafb",
    fontWeight: "600"
  },
  btnSecondary: {
    backgroundColor: "#020617",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#6b7280",
    marginTop: 10
  },
  btnSecondaryText: {
    fontSize: 13,
    color: "#e5e7eb"
  },
  btnGhost: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#4b5563",
    marginTop: 6
  },
  btnGhostText: {
    fontSize: 13,
    color: "#9ca3af"
  },
  hint: {
    fontSize: 11,
    color: "#9ca3af",
    marginTop: 4
  },
  grid: {
    marginTop: 4
  },
  cardTitle: {
    fontSize: 15,
    color: "#e5e7eb",
    fontWeight: "600",
    marginBottom: 6
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 3
  },
  infoLabel: {
    fontSize: 12,
    color: "#9ca3af"
  },
  infoValue: {
    fontSize: 12,
    color: "#e5e7eb",
    textAlign: "right",
    marginLeft: 12
  },
  bodyText: {
    fontSize: 13,
    color: "#d1d5db",
    marginBottom: 8
  },
  sectionTitle: {
    fontSize: 13,
    color: "#e5e7eb",
    marginTop: 4,
    marginBottom: 2,
    fontWeight: "500"
  },
  bullet: {
    fontSize: 12,
    color: "#9ca3af",
    marginVertical: 1
  }
});

