import { StyleSheet, Text, View } from "react-native";

type CarteBadgeProps = {
    nom: string;
    etat: boolean;
    coffres: string[];
};

export default function CarteBadge({nom, etat, coffres} : CarteBadgeProps) {
    return (
        <View style={styles.contour}>
            <View style={styles.informations}>
              <Text>Badge à : {nom}</Text>
              <Text style={styles.permission}> {etat ? "actif" : "innactif"} </Text>
            </View>
            <Text>Coffres: {coffres.join(", ")} </Text>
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
    backgroundColor: "red",
    padding: 5, 
    paddingLeft: 10,
    paddingRight: 10,
  },
});