import { StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

type ButtonProps = {
    onPressAction: () => void;
    titre: string;
    style?: StyleProp<ViewStyle>; 
    desactive?: boolean;
}

export default function CustomBouton({onPressAction, titre, style, desactive} : ButtonProps) {
  return (
    <TouchableOpacity
        onPress={onPressAction}
        disabled={desactive}
        style={[
          styles.bouton, 
          style ? style : {backgroundColor: "#3db7f0"},
          desactive && styles.desactive
        ]}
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
    },
    desactive: {
        opacity: 0.4,
    },
})