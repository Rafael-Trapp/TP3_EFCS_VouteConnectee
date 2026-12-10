import { StyleSheet, Text, View } from "react-native";
import CustomBouton from "./CustomBoutom";

type CarteBadgeInconnuProps = {
  uid: string;
  surAssigner: () => void;
};

export default function CarteBadgeInconnu({ uid, surAssigner }: CarteBadgeInconnuProps) {
  return (
    <View style={styles.contour}>
      <Text>Badge non identifié</Text>
      <Text>UID : {uid}</Text>
      <View style={styles.boutons}>
        <CustomBouton titre="Assigner" onPressAction={surAssigner} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contour: {
    borderRadius: 15,
    borderColor: "#000000",
    borderWidth: 1,
    padding: 15,
    width: "70%",
  },
  boutons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
});