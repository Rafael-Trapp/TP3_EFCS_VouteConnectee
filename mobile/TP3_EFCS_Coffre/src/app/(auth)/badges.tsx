import { StyleSheet, Text, View } from "react-native";
import EnTete from "../../../composants/EnTete";

export default function Badges() {
  return (
      <View style={styles.container}>
          <EnTete titre="Badge"/>
          <Text>Écran des Badges</Text>
      </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});