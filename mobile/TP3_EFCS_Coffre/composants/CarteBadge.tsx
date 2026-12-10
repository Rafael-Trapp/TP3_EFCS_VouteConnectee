import { StyleSheet, Text, View } from "react-native";
import CustomBouton from "./CustomBoutom";

type CarteBadgeProps = {
    nom: string;
    etat: boolean;
    coffres: string[];
    surModifier: () => void;
    surSupprimer: () => void;
};

export default function CarteBadge({nom, etat, coffres, surModifier, surSupprimer} : CarteBadgeProps) {
    return (
        <View style={styles.contour}>
            <View style={styles.informations}>
              <Text>Badge à : {nom}</Text>
              <Text style={[styles.permission, etat ? styles.actif : styles.inactif]}>
                {etat ? "actif" : "inactif"}
              </Text>
            </View>
            <Text>Coffres: {coffres.join(", ")} </Text>
            <View style={styles.boutons}>
              <CustomBouton titre="Modifier" onPressAction={surModifier} />
              <CustomBouton
                titre="Supprimer"
                onPressAction={surSupprimer}
                style={{backgroundColor: "#f07070"}}
              />
            </View>
          </View>
    );
}

const styles = StyleSheet.create({
  contour: {
    borderRadius: 15,
    borderColor: "#000000",
    borderWidth: 1,
    padding: 15,
    width: "70%",
  },
  informations: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  permission: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#000000",
    padding: 5,
    paddingLeft: 10,
    paddingRight: 10,
  },
  actif: {
    backgroundColor: "#7ed57e",
  },
  inactif: {
    backgroundColor: "red",
  },
  boutons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
});