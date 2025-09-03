// app/index.tsx
import BalanceCard from "@/app/components/BalanceCard";
import ProfileNotification from "@/app/components/ProfileNotification";
import { SafeAreaView, Text, StyleSheet, StatusBar, View } from "react-native";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View className="flex flex-col px-[20px] pt-[25px]">
        <ProfileNotification />
        <BalanceCard />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight || 0, // Handles Android safe area
    backgroundColor: "#fff",
  },
});
