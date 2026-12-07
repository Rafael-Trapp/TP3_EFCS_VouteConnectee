import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChoisirAvatar from "../../composants/ChoisirAvatar";
import CustomBouton from "../../composants/CustomBoutom";
import { useAuth } from "../../hooks/useAuth";
import { useAvatar } from "../../hooks/useAvatar";

export default function CreerCompte() {
    const {creerCompte} = useAuth();
    const {avatar, sauvegarderAvatar} = useAvatar();
    const [messageErreur, setMessageErreur] = useState<string>("");
    const [prenom, setPrenom] = useState<string>("");
    const [nom, setNom] = useState<string>("");
    const [courriel, setCourriel] = useState<string>("");
    const [motPasse, setMotPasse] = useState<string>("");

    const surCreationCompte = async () => {
        setMessageErreur("");
        if ((prenom === "" || nom === "" || courriel === "" || motPasse === "")) {
            setMessageErreur("Tous les champs doivent être remplis")
            return;
        }

        try {
            const uid = await creerCompte(courriel, motPasse, prenom, nom);
            if (avatar) await sauvegarderAvatar(uid);
            router.replace("/badges");
        } catch (error: any) {
            //Codes d'erreurs donnés par I.A
            if (error.code === "auth/email-already-in-use") { 
                setMessageErreur("Ce courriel est déjà utilisé");
            } else if (error.code === "auth/weak-password") {
                setMessageErreur("Le mot de passe doit contenir au moins 6 caractères");
            } else if (error.code === "auth/invalid-email") {
                setMessageErreur("Le courriel n'est pas valide");
            } else {
                setMessageErreur("Une erreur est survenue, veuillez réessayer");
            }
        } 
    }

  return (
    <SafeAreaView style={styles.container}>
        <ChoisirAvatar/>
        <View>
            <TextInput
                style={styles.input}
                value={prenom}
                onChangeText={setPrenom}
                placeholder="Prenom"
                placeholderTextColor="gray"
            />
            <TextInput
                style={styles.input}
                value={nom}
                onChangeText={setNom}
                placeholder="Nom"
                placeholderTextColor="gray"
            />
            <TextInput
                style={styles.input}
                value={courriel}
                onChangeText={setCourriel}
                placeholder="Courriel"
                placeholderTextColor="gray"
            />
            <TextInput
                style={styles.input}
                value={motPasse}
                onChangeText={setMotPasse}
                placeholder="Mot de passe"
                placeholderTextColor="gray"
                secureTextEntry={true}
            />
            <CustomBouton
                titre="Créer un compte"
                onPressAction={surCreationCompte}
            />
        </View>
        <Text style={styles.erreur}>{messageErreur}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    padding: 4, 
    backgroundColor: "#ffffff", 
    borderRadius: 5, 
    margin: 3 
  },
  erreur: {
    color: "red",
    fontSize: 12,
  },
});
