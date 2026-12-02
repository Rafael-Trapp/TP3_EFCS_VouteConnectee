import { StyleSheet, Text, View } from "react-native";
import EnTete from "../../../composants/EnTete";

export default function Coffres() {
    
    return (
        <View style={styles.container}>
            <EnTete titre="Coffres"/>
            <Text>Écran des coffres.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});