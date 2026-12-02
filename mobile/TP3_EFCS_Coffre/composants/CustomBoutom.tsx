import { StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

type ButtonProps = {
    onPressAction: () => void;
    titre: string;
    style?: StyleProp<ViewStyle>; 
}

export default function CustomBouton({onPressAction, titre, style} : ButtonProps) {
  return (
    <TouchableOpacity
        onPress={onPressAction}
        style={[styles.bouton, style ? style : {backgroundColor: "#3db7f0"}]}
    >
      <Text> { titre } </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
    bouton: {
        padding: 8,
        borderRadius: 10,
        margin: 5,
        textAlign: "center"
    }
})