import { Timestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import CarteEvenement from "../../../composants/CarteEvenement";
import CustomBouton from "../../../composants/CustomBoutom";
import EnTete from "../../../composants/EnTete";
import { useBadges } from "../../../hooks/useBadges";
import { useJournal } from "../../../hooks/useJournal";
import { CategorieFiltre } from "../../../types/journal";

//Fonction crée par IA afin de formater la date de type TimeStamp vers string
//prompt: Aide moi à construire une fonction pour formater mon type TimeStamp vers string
function formaterDate  (date: Timestamp) : string {
  const d = date.toDate();
  const jj = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const aaaa = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${jj}/${mm}/${aaaa} ${hh}:${min}`;
}

export default function Journal() {

  const {evenementsFiltres, chargerEvenements, filtrer} = useJournal();
  const {badgesConnus, chargerBadges} = useBadges();
  const [categorie, setCategorie] = useState<CategorieFiltre>("coffre");
  const [texte, setTexte] = useState("");

  const changerTexte = (nouveauTexte: string) => {
    setTexte(nouveauTexte);
    filtrer(categorie, nouveauTexte);
  };

  const changerCategorie = (nouvelleCategorie: CategorieFiltre) => {
    setCategorie(nouvelleCategorie);
    filtrer(nouvelleCategorie, texte);
  };

  const trouverNomBadge = (uid?: string) => {
    if (!uid) return undefined;
    const badge = badgesConnus.find((b) => b.uid === uid);
    return badge?.nom ? badge.nom : uid;
  };

  useEffect(() => {
    chargerEvenements();
    chargerBadges();
  }, [])
    
  return (
    <View style={styles.container}>
      <EnTete titre="Journal"/>

      <View style={styles.choixFiltre}>
        <CustomBouton
          titre="Par coffre"
          onPressAction={() => changerCategorie("coffre")}
          desactive={categorie === "coffre"}
        />
        <CustomBouton
          titre="Par type"
          onPressAction={() => changerCategorie("type")}
          desactive={categorie === "type"}
        />
      </View>

      <TextInput
        style={styles.champ}
        value={texte}
        onChangeText={changerTexte}
        placeholder={categorie === "coffre" ? "Nom du coffre" : "Type d'événement"}
      />

      <FlatList
        data={evenementsFiltres}
        keyExtractor={(evenement) => evenement.id}
        style={styles.liste}
        contentContainerStyle={styles.contenuListe}
        ListEmptyComponent={
          <Text>
            Aucun évenement détecté.
          </Text>
        }
        renderItem={({item}) =>   
          <CarteEvenement
            type={item.type}
            nomCoffre={item.coffre}
            date={formaterDate(item.horodatage)}
            couleur={item.couleur}
            badge={trouverNomBadge(item.badge)}
          />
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
  choixFiltre: {
    flexDirection: "row",
    gap: 20,
    marginVertical: 10,
  },
  champ: {
    width: "70%",
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
  },
  liste: {
    width: "100%",
  },
  contenuListe: {
    alignItems: "center",
    gap: 20,
  },
});