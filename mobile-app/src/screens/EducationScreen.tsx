import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function EducationScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>投资者教育中心</Text>
      <Text style={styles.subtitle}>
        通过短视频、漫画和互动问答，帮助你逐步建立正确的理财观念与风险意识。
      </Text>

      <View style={styles.row}>
        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>一分钟短视频</Text>
          <Text style={styles.body}>产品概念解释、防骗指南等轻量内容形式。</Text>
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>视频位（示意）</Text>
          </View>
        </View>

        <View style={[styles.card, styles.flex]}>
          <Text style={styles.cardTitle}>长图文漫画</Text>
          <Text style={styles.body}>例如《小明的理财历险记》，用故事讲清楚复杂概念。</Text>
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>漫画位（示意）</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>互动答题</Text>
        <Text style={styles.body}>通过问答闯关赢积分，检测你的理财知识掌握情况。</Text>
        <TouchableOpacity style={[styles.btn, styles.btnSecondary]}>
          <Text style={styles.btnSecondaryText}>开始答题（示意）</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>为你推荐的学习主题（示例）</Text>
        <View style={styles.tags}>
          <Tag label="什么是净值型理财？" />
          <Tag label="保本与非保本有什么区别？" />
          <Tag label="如何识别“保本高收益”骗局？" />
          <Tag label="应急资金应该放在哪里？" />
        </View>
      </View>
    </ScrollView>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.tagText}>{label}</Text>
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
    borderColor: "#374151",
    marginTop: 8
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
  body: {
    fontSize: 13,
    color: "#d1d5db"
  },
  placeholder: {
    marginTop: 10,
    height: 100,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderStyle: "dashed",
    borderColor: "#6b7280",
    alignItems: "center",
    justifyContent: "center"
  },
  placeholderText: {
    fontSize: 12,
    color: "#9ca3af"
  },
  btn: {
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10
  },
  btnSecondary: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#6b7280"
  },
  btnSecondaryText: {
    fontSize: 13,
    color: "#e5e7eb"
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 6
  },
  tag: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#4b5563",
    backgroundColor: "#020617"
  },
  tagText: {
    fontSize: 12,
    color: "#e5e7eb"
  }
});

