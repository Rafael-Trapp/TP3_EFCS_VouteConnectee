import { StyleSheet, Text, View } from "react-native";
import EnTete from "../../../composants/EnTete";

export default function Journal() {
    
    return (
        <View style={styles.container}>
          <EnTete titre="Journal"/>
            <Text>Écran du journal</Text>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});