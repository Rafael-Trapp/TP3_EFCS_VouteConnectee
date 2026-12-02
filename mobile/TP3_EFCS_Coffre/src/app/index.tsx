import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomBouton from "../../composants/CustomBoutom";
import { useAuth } from "../../hooks/useAuth";

export default function Index() {

  const {seConnecter} = useAuth();
  const [messageErreur, setMessageErreur] = useState<string>("");
  const [courriel, setCourriel] = useState<string>("");
  const [motPasse, setMotPasse] = useState<string>("");

  const surConnexion = async () => {
    setMessageErreur("");
    if (courriel === "" || motPasse === "") {
      setMessageErreur("Tous les champs doivent être remplis")
      return;
    }

    try {
      await seConnecter(courriel, motPasse);
      router.replace("/badges");
    } catch (error: any) {
      //Codes d'erreurs donnés par I.A
      if (error.code === "auth/invalid-email") { 
          setMessageErreur("Le courriel n'est pas valide");
      } else if (error.code === "auth/invalid-credential") {
          setMessageErreur("Courriel ou mot de passe incorrect");
      } else {
          setMessageErreur("Une erreur est survenue, veuillez réessayer");
      }
    } 
  }

  const surLienClique = () => {
    router.push("/creerCompte");
  }


  return (
    <SafeAreaView style={styles.container}>
      <Text>Écran du début (index)</Text>
      <View>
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
            titre="Se connecter"
            onPressAction={surConnexion}
          />
        <Pressable onPress={() => surLienClique()}>
          <Text style={styles.link}>Créer un compte</Text>
        </Pressable>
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
  link: {
    color: "#7ec5ff",
    fontSize: 12,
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
