import { StyleSheet, Text, View } from "react-native";

type CarteEvenementProps = {
    type: string;
    nomCoffre: string;
    date: string;
    couleur: string;
    badge?: string;
}

export default function CarteEvenement({type, nomCoffre, date, couleur, badge} : CarteEvenementProps) {
    return (
        <View style={[styles.contenant, {borderColor: `${couleur}`}]}>
            <Text style={styles.type}> {type} </Text>
            <Text> Coffre: {nomCoffre} </Text>
            {badge && <Text> Badge à: {badge} </Text>}
            <Text> Date: {date} </Text>
        </View>
    );
}

const styles = StyleSheet.create({
  contenant: {
    borderRadius: 15,
    borderWidth: 3,
    padding: 15,
    width: "100%",
    fontWeight: "bold"
  },
  type: {
    flex: 1,
    alignSelf: "center",
    marginBottom: 8
  },
});