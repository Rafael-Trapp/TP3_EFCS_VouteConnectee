import { useActionSheet } from "@expo/react-native-action-sheet";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Alert, Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { useAvatar } from "../hooks/useAvatar";

//Fonction fortement inspiré d'exemple fourni sur Léa
export default function ChoisirAvatar() {

  const { avatar, enregistrerUri } = useAvatar();
  const { showActionSheetWithOptions } = useActionSheet();

  const choisirImageGalerie = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission d'accéder à la galerie refusée !");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      enregistrerUri(result.assets[0].uri);
    }
  };

  const prendrePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      alert("Permission d'accéder à la caméra refusée !");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      enregistrerUri(result.assets[0].uri);
    }
  };

  const handleChangementAvatar = () => {
    showActionSheetWithOptions(
      { options: ["Galerie", "Caméra" ,"Annuler"], cancelButtonIndex: 2 },
      (buttonIndex) => {
        if (buttonIndex === 0) choisirImageGalerie();
        else if (buttonIndex === 1) prendrePhoto();
      },
    );
  };

  return (
    <View style={styles.avatarContainer}>
      {avatar ? (
        <Image source={{ uri: avatar }} style={styles.avatar} />
      ) : (
        <FontAwesome name="user-circle" size={150} color="#bbb" />
      )}
      <TouchableOpacity style={styles.editButton} onPress={handleChangementAvatar}>
        <MaterialIcons name="edit" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    avatarContainer: { 
        position: "relative" 
    },
    avatar: { 
        width: 150, 
        height: 150, 
        borderRadius: 75, 
        backgroundColor: "#eee" 
    },
    editButton: {
        position: "absolute",
        bottom: 0,
        right: 0,
        backgroundColor: "#007bff",
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#fff",
    },
});