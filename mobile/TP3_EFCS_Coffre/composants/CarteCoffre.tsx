import { StyleSheet, Text, View, Button } from "react-native";
import { Coffre } from "../types/coffre";

type CarteCoffreProps = {
    coffre: Coffre;
    modifier: () => void;
    details: () => void;
};

export default function CarteCoffre({
    coffre,
    modifier,
    details
}: CarteCoffreProps) {
    const temperature = coffre.derniereMesure?.temperature;

    const horsLimites = temperature !== undefined &&
    (temperature < coffre.tempMin ||
     temperature > coffre.tempMax);
    return (
        <View style={styles.contour}>
            <Text style={styles.nom}>{coffre.nom}</Text>

            <Text>Identifiant : {coffre.idCoffre}</Text>
            <Text
                style={{
                    color: coffre.etat === "OUVERT" ? "green" : "red",
                    fontWeight: "bold"
                }}
            >
                État : {coffre.etat === "OUVERT" ? "Ouvert" : "Fermé"}
            </Text>
            <Text>
                Température minimale : {coffre.tempMin} °C
            </Text>

            <Text>
                Température maximale : {coffre.tempMax} °C
            </Text>
            {coffre.derniereMesure ? (
    <View>
        <Text style={{
            color: horsLimites ? "red" : "green",
            fontWeight: "bold"
        }}>
            Température : {coffre.derniereMesure.temperature} °C
        </Text>

        <Text>
            Dernière mesure : {
                coffre.derniereMesure.horodatage
                    .toDate()
                    .toLocaleString("fr-CA")
            }
        </Text>

                {horsLimites && (
                    <Text style={{ color: "red" }}>
                        Température hors limites
                    </Text>
                )}
            </View>
        ) : (
            <Text>Aucune mesure disponible</Text>
        )}
            <Button
                title="Modifier"
                onPress={modifier}
            />
            <Button
                title="Détails"
                onPress={details}
            />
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