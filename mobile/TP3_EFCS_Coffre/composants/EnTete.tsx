import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, router } from "expo-router";
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from '../hooks/useAuth';
import { useAvatar } from '../hooks/useAvatar';
import ModalHeader from './ModalEntete';

type HeaderProps = {
  titre: string;
}

export default function EnTete({titre} : HeaderProps) {
  const {estAuthentifie, seDeconnecter} = useAuth();
  const {avatar} = useAvatar();
  const [modalVisible, setModalVisible] = useState(false);

  const onHomePress = () => {
    router.replace("/badges");
  }

  const afficherConnexion = () => {
    if (estAuthentifie) {
      return (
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
    fermerModal();
    seDeconnecter();
  }

  return (
    <View style={styles.header}>
      <ModalHeader
        visible={modalVisible}
        surFermer={fermerModal}
        surDeconnexion={surDeconnexion}
      />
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
    backgroundColor: "#ffffff",
  },
  link: {
    color: "#5a83ee",
    fontSize: 18,
  },
  title: {
    fontWeight: "bold",
    fontSize: 22,
  },
  headerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
});