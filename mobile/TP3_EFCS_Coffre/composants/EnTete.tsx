import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, router } from "expo-router";
import { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../hooks/useAuth';
import { useAvatar } from '../hooks/useAvatar';

type HeaderProps = {
  titre: string;
}

export default function EnTete({titre} : HeaderProps) {
  const {estAuthentifie, seDeconnecter} = useAuth(); 
  const {avatar} = useAvatar()
  const insets = useSafeAreaInsets();

  //https://reactnative.dev/docs/modal  inspiration modal
  //aide I.A pour styles et positionnement, prompt: Help me fix my modal so it becomes shorter and under the profile icon (screenshot de comment le modal était avant + code du modal)
  const [modalVisible, setModalVisible] = useState(false);

  const onHomePress = () => {
    router.replace("/badges")
  }

  const afficherConnexion = () => {
    if (estAuthentifie) {
        return(
            <Pressable onPress={() => setModalVisible(true)}>
                {avatar ? (
                    <Image source={{ uri: avatar }} style={styles.headerAvatar} />
                  ) : (
                    <FontAwesome name="user-circle" size={24} color="black" />
                  )}
            </Pressable>
        );
    } else {
        return (
            <Link href={'/'} asChild>
                <Pressable>
                    <Text style={styles.link}>Se connecter</Text>
                </Pressable>
            </Link>
        );
    }
  }

  const fermerModal = () => setModalVisible(false);

  const surDeconnexion = () => {
    fermerModal()
    seDeconnecter();
  }

  return (
      <View style={styles.header}>
        <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}
            onRequestClose={fermerModal}
        >
            <View style={styles.overlay}>
                <Pressable style={StyleSheet.absoluteFill} onPress={fermerModal}/>
                <View style={[styles.menu, {top: insets.top + 110}]}>
                    <Pressable style={styles.menuItem} onPress={surDeconnexion}>
                        <Text style={styles.logout}> Logout </Text> 
                    </Pressable>
                </View>
            </View>
        </Modal>
        <Pressable onPress={onHomePress}>
          <FontAwesome name="home" size={28} color="black" />
        </Pressable>
        <Text style={styles.title}> {titre} </Text>
        {afficherConnexion()}
      </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    width: "100%",
    paddingHorizontal: 16,
    paddingBottom: 12,
    paddingTop: 12,
    backgroundColor: "#ffffff"
  },
  link: {
    color: "#5a83ee",
    fontSize: 18
  },
  title: {
    fontWeight: "bold",
    fontSize: 22,
  },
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
    color: "red"
  },
  headerAvatar: { 
    width: 32, 
    height: 32, 
    borderRadius: 16 
  },
});
