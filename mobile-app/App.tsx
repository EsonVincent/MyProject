import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import HomeScreen from "./src/screens/HomeScreen";
import ProductInsightScreen from "./src/screens/ProductInsightScreen";
import AdvisorScreen from "./src/screens/AdvisorScreen";
import FinancialHealthScreen from "./src/screens/FinancialHealthScreen";
import PlanningScreen from "./src/screens/PlanningScreen";
import EducationScreen from "./src/screens/EducationScreen";

export type RootStackParamList = {
  Home: undefined;
  Insight: undefined;
  Advisor: undefined;
  Health: undefined;
  Planning: undefined;
  Education: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={styles.logoDot} />
          <Text style={styles.logoText}>AI理财助手</Text>
        </View>
        <View style={styles.navBar}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <NavChip label="首页" />
            <NavChip label="智能解读" />
            <NavChip label="AI顾问" />
            <NavChip label="财务健康" />
            <NavChip label="场景规划" />
            <NavChip label="投教中心" />
          </ScrollView>
        </View>
        <View style={styles.content}>
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: "#051413" }
            }}
          >
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Insight" component={ProductInsightScreen} />
            <Stack.Screen name="Advisor" component={AdvisorScreen} />
            <Stack.Screen name="Health" component={FinancialHealthScreen} />
            <Stack.Screen name="Planning" component={PlanningScreen} />
            <Stack.Screen name="Education" component={EducationScreen} />
          </Stack.Navigator>
        </View>
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            本服务不构成投资建议，历史收益不代表未来表现。
          </Text>
        </View>
      </SafeAreaView>
    </NavigationContainer>
  );
}

function NavChip({ label }: { label: string }) {
  return (
    <TouchableOpacity style={styles.navChip}>
      <Text style={styles.navChipText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#051413"
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 4
  },
  logoDot: {
    width: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: "#0d9488",
    marginRight: 8
  },
  logoText: {
    color: "#f9fafb",
    fontSize: 18,
    fontWeight: "700"
  },
  navBar: {
    paddingHorizontal: 12,
    paddingVertical: 6
  },
  navChip: {
    backgroundColor: "#0f172a",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 6
  },
  navChipText: {
    color: "#e5e7eb",
    fontSize: 12
  },
  content: {
    flex: 1
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#1f2937"
  },
  footerText: {
    fontSize: 11,
    color: "#9ca3af"
  }
});

