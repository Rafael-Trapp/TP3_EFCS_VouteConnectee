import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import {
    Alert,
    Button,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    View
} from "react-native";
import { Coffre } from "../../../types/coffre";
import EnTete from "../../../composants/EnTete";
import CarteCoffre from "../../../composants/CarteCoffre";
import FormulaireCoffre from "../../../composants/FormulaireCoffre";
import { useCoffres } from "../../../hooks/useCoffres";
import DetailsCoffre from "../../../composants/DetailsCoffre";

export default function Coffres() {

    const {
    coffres,
    chargerCoffres,
    creerCoffre,
    modifierCoffre
} = useCoffres();

    const [modalVisible, setModalVisible] = useState(false);
    const [coffreSelectionne, setCoffreSelectionne] =
    useState<Coffre | undefined>(undefined);
    const [detailsVisible, setDetailsVisible] = useState(false);
    const [actualisation, setActualisation] = useState(false);
    const [coffreDetails, setCoffreDetails] =
    useState<Coffre | undefined>(undefined);

    const charger = async () => {

    setActualisation(true);

    try {
        const resultat = await chargerCoffres();

        if (!resultat.succes) {
            Alert.alert("Erreur", resultat.message);
        }
    } catch {
        Alert.alert("Erreur", "Chargement impossible");
    } finally {
        setActualisation(false);
    }
};

  // Actualisation des coffres lorsque l'écran reprend le focus
// https://docs.expo.dev/versions/latest/sdk/router/#usefocuseffect
    useFocusEffect(
    useCallback(() => {
        charger();
    }, [])
);

    return (
        <View style={styles.container}>

            <EnTete titre="Coffres" />

            <Button
                title="Ajouter un coffre"
                onPress={() => {
                    setCoffreSelectionne(undefined);
                    setModalVisible(true);
                }}
            />

            <Modal
                visible={modalVisible}
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >
                {modalVisible && (
                    <FormulaireCoffre
                        coffre={coffreSelectionne}
                        enregistrer={
                            coffreSelectionne
                                ? modifierCoffre
                                : creerCoffre
                        }
                        annuler={() => setModalVisible(false)}
                    />
                )}
            </Modal>
            <Modal
              visible={detailsVisible}
              animationType="slide"
              onRequestClose={() => setDetailsVisible(false)}
          >
              {detailsVisible && coffreDetails && (
                  <DetailsCoffre
                      coffre={coffreDetails}
                      fermer={() => setDetailsVisible(false)}
                  />
              )}
          </Modal>

            <FlatList
                data={coffres}
                keyExtractor={(coffre) => coffre.idCoffre}
                style={styles.liste}
                contentContainerStyle={styles.contenuListe}
                renderItem={({ item }) => (
                    <CarteCoffre
                        coffre={item}
                        modifier={() => {
                            setCoffreSelectionne(item);
                            setModalVisible(true);
                        }}
                        details={() => {
                            setCoffreDetails(item);
                            setDetailsVisible(true);
                        }}
                    />
                )}
                // Rafraichissement manuel de la liste
                // https://reactnative.dev/docs/flatlist  
                refreshing={actualisation}
                onRefresh={charger}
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