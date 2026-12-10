import { Checkbox } from 'expo-checkbox';
import { useState } from "react";
import { FlatList, Modal, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Badge } from "../types/badge";
import { memesCoffres } from "../utils/badge";
import CustomBouton from './CustomBoutom';

type ModalBadgeProps = {
  visible: boolean;
  badge: Badge;
  coffresDisponibles: { uid: string; nom: string }[]; //tous les coffres identifié dans firebase
  surFermer: () => void;
  surConfirmation: (nom: string, coffres: string[], actif: boolean) => void;
};

//https://reactnative.dev/docs/modal  inspiration modal
//aide I.A pour styles et positionnement, prompt: Help me fix my modal so it becomes cleaner on the screen 
// (screenshot de comment le modal était avant + code du modal)
export default function ModalModifierBadge({
  visible, badge, coffresDisponibles, surFermer, surConfirmation,
}: ModalBadgeProps) {
  const [nom, setNom] = useState(badge.nom);
  //aidé par IA pour avoir les coffres séléctionnés par le badge
  const [coffres, setCoffres] = useState<string[]>( 
    badge.coffres.filter((uid) => coffresDisponibles.some((c) => c.uid === uid))
  );
  const [actif, setActif] = useState(badge.actif);

  const toggleCoffre = (uid: string) => {
    //utilisation de prev pour redessiner React (nouveau rendu declanché)
    setCoffres(prev =>
      prev.includes(uid) ? prev.filter(c => c !== uid) : [...prev, uid]
    );
  };

  const nomValide = nom.trim().length > 0;

  const coffresValide = coffres.length > 0;

  const aChange =
    nom.trim() !== badge.nom ||
    actif !== badge.actif ||
    !memesCoffres(coffres, badge.coffres);

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={surFermer}>
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.titre}>Modifier le badge</Text>

          <Text style={styles.label}>Nom</Text>
          <TextInput value={nom} onChangeText={setNom} style={styles.input} />

          <Text style={styles.label}>Coffres compatibles</Text>
          <FlatList
            data={coffresDisponibles}
            keyExtractor={(coffre) => coffre.uid}
            numColumns={3}
            style={styles.liste}
            renderItem={({item}) =>
                <View style={styles.coffre}>
                    {/* https://docs.expo.dev/versions/latest/sdk/checkbox/ */}
                    <Checkbox
                        value={coffres.includes(item.uid)}
                        onValueChange={() => toggleCoffre(item.uid)}
                    />
                    <Text style={styles.nomCoffre}>{item.nom}</Text>
                </View>
            }
          />

          <View style={styles.ligneEtat}>
            <Text style={styles.label}>Actif</Text>
            {/*https://reactnative.dev/docs/switch*/}
            <Switch value={actif} onValueChange={setActif} />
          </View>

          <View style={styles.boutons}>
            <CustomBouton
                titre="Annuler"
                onPressAction={surFermer}
                style={{backgroundColor: "#d9d9d9"}}
            />
            <CustomBouton
                titre="Confirmer"
                onPressAction={() => surConfirmation(nom.trim(), coffres, actif)}
                desactive={!nomValide || !aChange || !coffresValide}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 24,
  },
  content: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 16,
  },
  titre: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 12,
  },
  label: {
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 6,
    padding: 8,
    marginBottom: 12,
  },
  liste: {
    maxHeight: 150,
    marginBottom: 12,
  },
  coffre: {
    flex: 1 / 2,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  nomCoffre: {
    marginLeft: 6,
  },
  ligneEtat: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  boutons: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
});