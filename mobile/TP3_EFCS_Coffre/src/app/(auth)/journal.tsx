import { StyleSheet, Text, View } from "react-native";
import EnTete from "../../../composants/EnTete";

export default function Journal() {
    
    return (
        <View style={styles.container}>
          <EnTete titre="Journal"/>
          <View style={[styles.contenant, {borderColor: "#000000"}]}>
            <Text style={styles.type}> Badge Refuse</Text>
            <Text> Coffre: coffre-01</Text>
            <Text> Badge à: {"pas encore assigné (uid)"} </Text>
            <Text> Date: 15/09/2026 à 13h17</Text>
          </View>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  contenant: {
    borderRadius: 15,
    borderWidth: 3,
    padding: 15,
    width: "70%",
    fontWeight: "bold"
  },
  type: {
    flex: 1,
    alignSelf: "center",
    marginBottom: 8
  },
});