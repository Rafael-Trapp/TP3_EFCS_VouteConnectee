import { useState } from "react";
import {
    Alert,
    Button,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

import { Coffre, DonneesCoffre } from "../types/coffre";

type Props = {
    coffre?: Coffre;
    enregistrer: (
        id: string,
        donnees: DonneesCoffre
    ) => Promise<any>;
    annuler: () => void;
};

export default function FormulaireCoffre({
    coffre,
    enregistrer,
    annuler
}: Props) {

    const [id, setId] = useState(coffre?.idCoffre ?? "");
    const [nom, setNom] = useState(coffre?.nom ?? "");
    const [code, setCode] = useState(coffre?.code ?? "");
    const [tempMin, setTempMin] = useState(
        coffre ? String(coffre.tempMin) : ""
    );
    const [tempMax, setTempMax] = useState(
        coffre ? String(coffre.tempMax) : ""
    );

    const [chargement, setChargement] = useState(false);

    const sauvegarder = async () => {

        if (!id.trim() || id.includes("/")) {
            Alert.alert("Erreur", "Identifiant invalide");
            return;
        }

        if (!nom.trim()) {
            Alert.alert("Erreur", "Le nom est obligatoire");
            return;
        }

        if (!/^\d{4}$/.test(code)) {
            Alert.alert(
                "Erreur",
                "Le code doit contenir exactement 4 chiffres"
            );
            return;
        }

        const min = Number(tempMin);
        const max = Number(tempMax);

        if (
            !tempMin.trim() ||
            !tempMax.trim() ||
            !Number.isFinite(min) ||
            !Number.isFinite(max)
        ) {
            Alert.alert(
                "Erreur",
                "Les températures doivent être des nombres"
            );
            return;
        }

        if (min >= max) {
            Alert.alert(
                "Erreur",
                "La température minimale doit être inférieure à la maximale"
            );
            return;
        }

        setChargement(true);

        try {
            const resultat = await enregistrer(id.trim(), {
                nom: nom.trim(),
                code,
                tempMin: min,
                tempMax: max
            });

            if (resultat.succes) {
                annuler();
            } else {
                Alert.alert("Erreur", resultat.message);
            }
        } catch {
            Alert.alert("Erreur", "Enregistrement impossible");
        } finally {
            setChargement(false);
        }
    };

    return (
        <View style={styles.container}>

            <Text style={styles.titre}>
                {coffre ? "Modifier le coffre" : "Ajouter un coffre"}
            </Text>

            <Text>Identifiant</Text>
            <TextInput
                style={styles.input}
                value={id}
                onChangeText={setId}
                editable={!coffre}
                autoCapitalize="none"
            />

            <Text>Nom</Text>
            <TextInput
                style={styles.input}
                value={nom}
                onChangeText={setNom}
            />

            <Text>Code à 4 chiffres</Text>
            <TextInput
                style={styles.input}
                value={code}
                onChangeText={setCode}
                keyboardType="number-pad"
                maxLength={4}
            />

            <Text>Température minimale</Text>
            <TextInput
                style={styles.input}
                value={tempMin}
                onChangeText={setTempMin}
                keyboardType="numeric"
            />

            <Text>Température maximale</Text>
            <TextInput
                style={styles.input}
                value={tempMax}
                onChangeText={setTempMax}
                keyboardType="numeric"
            />

            <Button
                title={chargement ? "Enregistrement..." : "Enregistrer"}
                onPress={sauvegarder}
                disabled={chargement}
            />

            <Button
                title="Annuler"
                onPress={annuler}
                color="#777"
                disabled={chargement}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 25,
        gap: 8,
    },
    titre: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 15,
    },
    input: {
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        padding: 10,
    },
});