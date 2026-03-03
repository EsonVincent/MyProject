import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function FinancialHealthScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>财务健康诊断（示意）</Text>
      <Text style={styles.subtitle}>
        手动录入你的资产与负债，系统将为你生成简单的财务概览与健康评分。
      </Text>

      <View style={styles.row}>
        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>资产录入</Text>
          <View style={styles.form}>
            <Label>资产名称</Label>
            <Input placeholder="如：工资卡、余额宝、理财A款" />
            <Label>金额（元）</Label>
            <Input placeholder="请输入金额" keyboardType="numeric" />
            <Label>类型</Label>
            <Input placeholder="现金及活期 / 银行理财 / 基金..." />
          </View>
          <TouchableOpacity style={[styles.btn, styles.btnPrimary]}>
            <Text style={styles.btnPrimaryText}>添加资产（示意）</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>负债录入</Text>
          <View style={styles.form}>
            <Label>负债名称</Label>
            <Input placeholder="如：房贷、车贷、消费贷" />
            <Label>剩余金额（元）</Label>
            <Input placeholder="请输入金额" keyboardType="numeric" />
          </View>
          <TouchableOpacity style={[styles.btn, styles.btnSecondary]}>
            <Text style={styles.btnSecondaryText}>添加负债（示意）</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.row}>
        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>本月财务概览（示例数据）</Text>
          <InfoRow label="总资产" value="350,000 元" />
          <InfoRow label="总负债" value="180,000 元" />
          <InfoRow label="净资产" value="170,000 元" />
          <InfoRow label="负债收入比" value="45%" />
        </View>

        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>财务健康评分（示意）</Text>
          <Text style={styles.score}>78 / 100</Text>
          <Text style={styles.body}>
            你已经拥有约 4
            个月的应急资金，整体杠杆水平可控。建议逐步增加流动性较好的短期理财，提升闲置资金利用率。
          </Text>
          <Text style={styles.hint}>
            评分仅为模型测算结果，不构成任何形式的投资或信贷建议。
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <Text style={styles.label}>{children}</Text>;
}

function Input(props: React.ComponentProps<typeof TextInput>) {
  return <TextInput {...props} style={styles.input} placeholderTextColor="#6b7280" />;
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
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
    color: "#f9fafb"
  },
  subtitle: {
    fontSize: 13,
    color: "#9ca3af",
    marginTop: 4,
    marginBottom: 8
  },
  row: {
    flexDirection: "column",
    rowGap: 10,
    marginTop: 8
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
    marginBottom: 6
  },
  form: {
    marginTop: 2,
    rowGap: 6
  },
  label: {
    fontSize: 12,
    color: "#9ca3af"
  },
  input: {
    marginTop: 2,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#4b5563",
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 13,
    color: "#e5e7eb",
    backgroundColor: "#020617"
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
  btnSecondary: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#6b7280"
  },
  btnSecondaryText: {
    fontSize: 13,
    color: "#e5e7eb"
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4
  },
  infoLabel: {
    fontSize: 12,
    color: "#9ca3af"
  },
  infoValue: {
    fontSize: 12,
    color: "#e5e7eb"
  },
  score: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f9fafb",
    marginVertical: 6
  },
  body: {
    fontSize: 13,
    color: "#d1d5db"
  },
  hint: {
    fontSize: 11,
    color: "#9ca3af",
    marginTop: 6
  }
});

