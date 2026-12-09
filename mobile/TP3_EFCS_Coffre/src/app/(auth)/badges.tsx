import { StyleSheet, Text, View } from "react-native";
import CarteBadge from "../../../composants/CarteBadge";
import EnTete from "../../../composants/EnTete";
import { Badge } from "../../../types/badge";


export default function Badges() {

  const badge : Badge = {
    uid: "",
    nom: "Rafael T",
    coffres: ["coffre-Rafael, coffre-maison"],
    actif: true
  };

  return (
      <View style={styles.container}>
          <EnTete titre="Badge"/>
          <Text>Écran des Badges</Text>
          <CarteBadge
            nom={badge.nom}
            coffres={badge.coffres}
            etat={badge.actif}
          />
      </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});