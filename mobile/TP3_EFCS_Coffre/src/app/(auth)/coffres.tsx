import { useEffect } from "react";
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";

import EnTete from "../../../composants/EnTete";
import CarteCoffre from "../../../composants/CarteCoffre";
import { useCoffres } from "../../../hooks/useCoffres";

export default function Coffres() {

    const { coffres, chargerCoffres } = useCoffres();

    const charger = async () => {
        const resultat = await chargerCoffres();

        if (!resultat.succes) {
            Alert.alert("Erreur", resultat.message);
        }
    };

    useEffect(() => {
        charger();
    }, []);

    return (
        <View style={styles.container}>

            <EnTete titre="Coffres" />

            <FlatList
                data={coffres}
                keyExtractor={(coffre) => coffre.idCoffre}
                style={styles.liste}
                contentContainerStyle={styles.contenuListe}
                renderItem={({ item }) => (
                    <CarteCoffre coffre={item} />
                )}
                ListEmptyComponent={
                    <Text>Aucun coffre enregistré</Text>
                }
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
    },
    liste: {
        width: "100%",
    },
    contenuListe: {
        paddingHorizontal: 40,
        gap: 10,
    },
});