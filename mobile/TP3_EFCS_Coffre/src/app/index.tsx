import { router } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  const surLienClique = () => {
    router.push("/creerCompte");
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text>Écran du début (index)</Text>
      <Pressable onPress={() => surLienClique()}>
        <Text style={styles.link}>Créer un compte</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  link: {
    color: "#7ec5ff",
    fontSize: 12,
  }
});
