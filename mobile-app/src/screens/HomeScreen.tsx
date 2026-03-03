import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import type { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>口袋里的理财专家</Text>
        <Text style={styles.heroSub}>
          用 AI 帮你看懂、会选、敢买理财产品，专为普通投资者打造的智能理财助手。
        </Text>
        <View style={styles.heroActions}>
          <TouchableOpacity
            style={[styles.btn, styles.btnPrimary]}
            onPress={() => navigation.navigate("Insight")}
          >
            <Text style={styles.btnPrimaryText}>上传说明书 · 智能解读</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, styles.btnSecondary]}
            onPress={() => navigation.navigate("Advisor")}
          >
            <Text style={styles.btnSecondaryText}>开始风险测评</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.grid}>
        <FeatureCard
          title="智能产品解读"
          desc="PDF / 图片一键上传，三分钟读懂复杂说明书。"
        />
        <FeatureCard
          title="AI 理财顾问"
          desc="基于风险测评，为你推荐千人千面的理财组合。"
        />
        <FeatureCard title="财务健康诊断" desc="资产与负债一站式视图，给出健康评分与建议。" />
      </View>
    </ScrollView>
  );
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{desc}</Text>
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
  hero: {
    backgroundColor: "#020617",
    borderRadius: 20,
    padding: 18,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#4b5563"
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f9fafb",
    marginBottom: 6
  },
  heroSub: {
    fontSize: 13,
    color: "#9ca3af",
    lineHeight: 18
  },
  heroActions: {
    flexDirection: "row",
    marginTop: 14,
    columnGap: 8
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center"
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
  grid: {
    marginTop: 14,
    rowGap: 10
  },
  card: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#374151"
  },
  cardTitle: {
    fontSize: 15,
    color: "#e5e7eb",
    fontWeight: "600",
    marginBottom: 4
  },
  cardDesc: {
    fontSize: 13,
    color: "#9ca3af"
  }
});

