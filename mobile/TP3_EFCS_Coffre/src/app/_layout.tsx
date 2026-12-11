import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import { router, Stack, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { AuthContexteProvider } from "../../contextes/contexteAuthentification";
import { AvatarContexteProvider } from "../../contextes/contexteAvatar";
import { BadgeContexteProvider } from "../../contextes/contexteBadge";
import { JournalContexteProvider } from "../../contextes/contexteJournal";
import { useAuth } from "../../hooks/useAuth";
import { CoffreContexteProvider } from "../../contextes/contexteCoffre";

function MainLayout() {
  const {estAuthentifie} = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (estAuthentifie === undefined) return;

    const dansGroupAuth = segments[0] === "(auth)";

    if (!estAuthentifie && dansGroupAuth) {
      router.replace("/");
    } else if (estAuthentifie && !dansGroupAuth) {
      router.replace("/badges");
    }
  }, [estAuthentifie, segments]);

  if (estAuthentifie === undefined) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Chargement de l'app...</Text>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerBackButtonDisplayMode: "minimal"}}>
      <Stack.Screen name="(auth)" options={{headerShown: false}}></Stack.Screen>
      <Stack.Screen name="index" options={{title:"Connexion à votre compte"}}></Stack.Screen>
      <Stack.Screen name="creerCompte" options={{title:"Créer votre compte"}}></Stack.Screen>
    </Stack>
  );
} 

export default function RootLayout() {
    return (
        <ActionSheetProvider>
            <AuthContexteProvider>
                <AvatarContexteProvider>
                    <CoffreContexteProvider>
                        <BadgeContexteProvider>
                            <JournalContexteProvider>
                                <MainLayout />
                            </JournalContexteProvider>
                        </BadgeContexteProvider>
                    </CoffreContexteProvider>
                </AvatarContexteProvider>
            </AuthContexteProvider>
        </ActionSheetProvider>
    );
}