import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import CarteBadge from "../../../composants/CarteBadge";
import EnTete from "../../../composants/EnTete";
import ModalModifierBadge from "../../../composants/ModalModifierBadge";
import { useBadges } from "../../../hooks/useBadges";
import { Badge } from "../../../types/badge";

export default function Badges() {
  const {badgesConnus, modifierBadge, supprimerBadge, chargerBadges} = useBadges();
  const [badgeEnEdition, setBadgeEnEdition] = useState<Badge | null>(null);
  //TEMPORAIRE, A REMPLACER AVEC CONTEXTE DES COFFRES
  const coffres = [
    { idCoffre: "coffre-Rafael", nom: "Coffre Rafael" },
    { idCoffre: "coffre-01", nom: "Coffre 01" },
    { idCoffre: "coffre-maison", nom: "Coffre maison" },
  ];

  useEffect(() => {
    chargerBadges();
  }, []);

  const onConfirmerModification = async (nom: string, coffresChoisis: string[], actif: boolean) => {
    if (!badgeEnEdition) return;
    const resultat = await modifierBadge(badgeEnEdition.uid, nom, coffresChoisis, actif);
    if (!resultat.succes) {
      Alert.alert("Erreur", resultat.message);
      return;
    }
    setBadgeEnEdition(null);
  };

  const onSupprimer = (badge: Badge) => {
    Alert.alert(
      "Supprimer le badge",
      `Voulez-vous vraiment supprimer le badge de ${badge.nom} ?`,
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: async () => {
            const resultat = await supprimerBadge(badge.uid);
            if (!resultat.succes) Alert.alert("Erreur", resultat.message);
          },
        },
      ]
    );
  };

  return (
      <View style={styles.container}>
          <EnTete titre="Badge"/>
          <FlatList
            data={badgesConnus}
            keyExtractor={(badge) => badge.uid}
            style={styles.liste}
            //styles aidés par IA
            contentContainerStyle={styles.contenuListe}
            ListEmptyComponent={<Text>Aucun badge enregistré</Text>}
            renderItem={({item}) =>
              <CarteBadge
                nom={item.nom}
                coffres={item.coffres}
                etat={item.actif}
                surModifier={() => setBadgeEnEdition(item)}
                surSupprimer={() => onSupprimer(item)}
              />
            }
          />

          {badgeEnEdition && (
            <ModalModifierBadge
              visible
              badge={badgeEnEdition}
              coffresDisponibles={coffres.map((c) => ({ uid: c.idCoffre, nom: c.nom }))}
              surFermer={() => setBadgeEnEdition(null)}
              surConfirmation={onConfirmerModification}
            />
          )}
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
    alignItems: "center",
    gap: 10,
  },
});