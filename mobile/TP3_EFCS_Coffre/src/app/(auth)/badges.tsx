import { useEffect, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import CarteBadge from "../../../composants/CarteBadge";
import CarteBadgeInconnu from "../../../composants/CarteBadgeInconnu";
import EnTete from "../../../composants/EnTete";
import ModalModifierBadge from "../../../composants/ModalModifierBadge";
import { useBadges } from "../../../hooks/useBadges";
import { Badge } from "../../../types/badge";

type Section = "connus" | "inconnus";

export default function Badges() {
  const {badgesConnus, badgesInconnus, assignerBadge, modifierBadge, supprimerBadge, chargerBadges} = useBadges();
  const [badgeEnEdition, setBadgeEnEdition] = useState<Badge | null>(null);
  const [section, setSection] = useState<Section>("connus");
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
    const estInconnu = badgesInconnus.some((b) => b.uid === badgeEnEdition.uid);
    const resultat = estInconnu
      ? await assignerBadge(badgeEnEdition.uid, nom, coffresChoisis, actif)
      : await modifierBadge(badgeEnEdition.uid, nom, coffresChoisis, actif);
    if (!resultat.succes) {
      Alert.alert("Erreur", resultat.message);
      return;
    }
    setBadgeEnEdition(null);
  };

  //Aidé par IA pour gérer l'alerte de suppression de badge (Supression en 2 étapes = plus sécuritaire)
  //Prompt: Aide moi à configurer l'arte afin de pouvoir supprimer les badges dans celle-ci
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

  const onglets: { valeur: Section; titre: string }[] = [
    { valeur: "connus", titre: `Badges assignés (${badgesConnus.length})` },
    { valeur: "inconnus", titre: `Badges inconnus (${badgesInconnus.length})` },
  ];

  return (
      <View style={styles.container}>
        <EnTete titre="Badge"/>
        <View style={styles.onglets}>
          {onglets.map((onglet) => {
            const actif = section === onglet.valeur;
            return (
              <Pressable
                key={onglet.valeur}
                style={[styles.onglet, actif && styles.ongletActif]}
                onPress={() => setSection(onglet.valeur)}
              >
                <Text style={actif && styles.texteActif}>{onglet.titre}</Text>
              </Pressable>
            );
          })}
        </View>

        <FlatList
          data={section === "connus" ? badgesConnus : badgesInconnus}
          keyExtractor={(badge) => badge.uid}
          style={styles.liste}
          contentContainerStyle={styles.contenuListe}
          ListEmptyComponent={
            <Text>
              {section === "connus" ? "Aucun badge enregistré" : "Aucun badge inconnu détecté"}
            </Text>
          }
          renderItem={({ item }) =>
            section === "connus" ? (
              <CarteBadge
                nom={item.nom}
                coffres={item.coffres}
                etat={item.actif}
                surModifier={() => setBadgeEnEdition(item)}
                surSupprimer={() => onSupprimer(item)}
              />
            ) : (
              <CarteBadgeInconnu
                uid={item.uid}
                surAssigner={() => setBadgeEnEdition(item)}
              />
            )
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
  onglets: {
    flexDirection: "row",
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: "#cccccc",
    marginBottom: 12,
  },
  onglet: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  ongletActif: {
    borderBottomColor: "#3db7f0",
  },
  texteActif: {
    fontWeight: "bold",
  },
  liste: {
    width: "100%",
  },
  contenuListe: {
    paddingHorizontal: 40,
    gap: 10,
  },
});