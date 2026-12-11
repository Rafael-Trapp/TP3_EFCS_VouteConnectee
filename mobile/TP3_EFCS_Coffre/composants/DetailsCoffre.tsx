import { useEffect, useState } from "react";
import {
    Alert,
    Button,
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Coffre } from "../types/coffre";
import { Mesure } from "../types/mesure";
import { useCoffres } from "../hooks/useCoffres";

type Props = {
    coffre: Coffre;
    fermer: () => void;
};

export default function DetailsCoffre({
    coffre,
    fermer
}: Props) {

    const { obtenirMesures } = useCoffres();

    const [mesures, setMesures] = useState<Mesure[]>([]);
    const [chargement, setChargement] = useState(false);

    const charger = async () => {
        setChargement(true);

        try {
            const resultat = await obtenirMesures(
                coffre.idCoffre
            );

            setMesures(resultat);

        } catch {
            Alert.alert(
                "Erreur",
                "Impossible de charger les mesures"
            );
        } finally {
            setChargement(false);
        }
    };

    useEffect(() => {
        charger();
    }, []);

    return (
        <View style={styles.container}>

            <Text style={styles.titre}>
                {coffre.nom}
            </Text>

            <Text>Identifiant : {coffre.idCoffre}</Text>

            <Text>
                Etat : {coffre.etat === "OUVERT"
                    ? "Ouvert"
                    : "Fermé"}
            </Text>

            <Text>
                Limites : {coffre.tempMin} à {coffre.tempMax} °C
            </Text>

            <Text style={styles.sousTitre}>
                Dernières mesures
            </Text>

            <FlatList
                data={mesures}
                // Rafraichissement manuel de la liste
                // https://reactnative.dev/docs/flatlist
                refreshing={chargement}
                onRefresh={charger}
                keyExtractor={(_, index) => String(index)}
                renderItem={({ item }) => {

                    const horsLimites =
                        item.temperature < coffre.tempMin ||
                        item.temperature > coffre.tempMax;

                    return (
                        <View style={styles.mesure}>
                            <Text style={{
                                color: horsLimites ? "red" : "black",
                                fontWeight: "bold"
                            }}>
                                {item.temperature} °C
                            </Text>

                            <Text>
                                {item.horodatage
                                    .toDate()
                                    .toLocaleString("fr-CA")}
                            </Text>

                            {horsLimites && (
                                <Text style={{ color: "red" }}>
                                    Hors limites
                                </Text>
                            )}
                        </View>
                    );
                }}
                ListEmptyComponent={
                    <Text>
                        {chargement
                            ? "Chargement..."
                            : "Aucune mesure disponible"}
                    </Text>
                }
            />

            <Button
                title="Fermer"
                onPress={fermer}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 25,
        paddingTop: 60,
        gap: 10
    },
    titre: {
        fontSize: 24,
        fontWeight: "bold"
    },
    sousTitre: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 15
    },
    mesure: {
        padding: 12,
        borderBottomWidth: 1,
        borderColor: "#ddd"
    }
});