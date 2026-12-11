import { RelativePathString, router } from "expo-router";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ONGLETS = [
  { nom: "Badges", chemin: "/badges" },
  { nom: "Coffres", chemin: "/coffres" },
  { nom: "Journal", chemin: "/journal" },
];

type ModalHeaderProps = {
  visible: boolean;
  surFermer: () => void;
  surDeconnexion: () => void;
};

//Inspiré fortement du Modal utilisé pour le Header du TP1
//Comme pour le TP1 IA a aidé pour les styles du modal et son placement
export default function ModalHeader({visible, surFermer, surDeconnexion} : ModalHeaderProps) {
  const insets = useSafeAreaInsets();

  const surChoixOnglet = (chemin: string) => {
    surFermer();
    router.replace(chemin as RelativePathString);
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={surFermer}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={surFermer} />
        <View style={[styles.menu, {top: insets.top + 110}]}>
          {ONGLETS.map((onglet) => (
            <Pressable
              key={onglet.nom}
              style={styles.menuItem}
              onPress={() => surChoixOnglet(onglet.chemin)}
            >
              <Text>{onglet.nom}</Text>
            </Pressable>
          ))}
          <Pressable style={styles.menuItem} onPress={surDeconnexion}>
            <Text style={styles.logout}> Logout </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  menu: {
    position: "absolute",
    right: 16,
    minWidth: 180,
    paddingVertical: 8,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  logout: {
    color: "red",
  },
});