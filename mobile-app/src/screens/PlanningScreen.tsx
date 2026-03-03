import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function PlanningScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>场景化理财规划（示意）</Text>
      <Text style={styles.subtitle}>
        选择人生目标，输入目标金额与年限，系统将给出储蓄 + 理财组合方案。
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>选择你的目标</Text>
        <View style={styles.rowWrap}>
          <Chip label="5年后买房首付" />
          <Chip label="子女教育金" />
          <Chip label="退休养老" />
          <Chip label="大额旅行" />
        </View>

        <View style={styles.form}>
          <Label>目标金额（元）</Label>
          <Input placeholder="例如：300000" keyboardType="numeric" />
          <Label>目标年限（年）</Label>
          <Input placeholder="例如：5" keyboardType="numeric" />
        </View>

        <TouchableOpacity style={[styles.btn, styles.btnPrimary]}>
          <Text style={styles.btnPrimaryText}>生成规划方案（示意）</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>每月需投入金额（示例）</Text>
          <Text style={styles.highlight}>约 4,800 元 / 月</Text>
          <Text style={styles.hint}>
            按假设年化收益率 4.0% 进行复利试算，实际收益以产品表现为准。
          </Text>
        </View>

        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>建议组合结构（示例）</Text>
          <InfoRow label="货币基金" value="20%" />
          <InfoRow label="银行理财" value="50%" />
          <InfoRow label="债券/混合基金" value="30%" />
          <Text style={styles.hint}>
            模拟收益不代表实际收益，仅供测算参考，不构成投资建议。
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

function Chip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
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
  card: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#374151",
    marginTop: 8
  },
  cardTitle: {
    fontSize: 15,
    color: "#e5e7eb",
    fontWeight: "600",
    marginBottom: 6
  },
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6
  },
  form: {
    marginTop: 10,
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
  row: {
    flexDirection: "column",
    rowGap: 10,
    marginTop: 8
  },
  flex: {
    flex: 1
  },
  highlight: {
    fontSize: 18,
    fontWeight: "700",
    color: "#f9fafb",
    marginVertical: 6
  },
  hint: {
    fontSize: 11,
    color: "#9ca3af",
    marginTop: 4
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
  }
});

