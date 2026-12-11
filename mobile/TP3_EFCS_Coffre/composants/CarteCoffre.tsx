import { StyleSheet, Text, View } from "react-native";
import { Coffre } from "../types/coffre";

type CarteCoffreProps = {
    coffre: Coffre;
};

export default function CarteCoffre({ coffre }: CarteCoffreProps) {
    return (
        <View style={styles.contour}>
            <Text style={styles.nom}>{coffre.nom}</Text>

            <Text>Identifiant : {coffre.idCoffre}</Text>

            <Text>
                Température minimale : {coffre.tempMin} °C
            </Text>

            <Text>
                Température maximale : {coffre.tempMax} °C
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    contour: {
        borderRadius: 15,
        borderColor: "#000000",
        borderWidth: 1,
        padding: 15,
    },
    nom: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
    },
});