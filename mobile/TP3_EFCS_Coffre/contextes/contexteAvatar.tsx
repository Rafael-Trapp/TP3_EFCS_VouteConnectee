import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { AvatarContexteType } from "../types/avatar";

export const AvatarContexte = createContext<AvatarContexteType | null>(null);

const getAvatarKey = (userId: string) => `avatar_${userId}`;

export const AvatarContexteProvider = ({
    children
} : {
    children: React.ReactNode;
}) => {

    const [avatar, setAvatar] = useState<string | null>(null);
    const [avatarPrecedent, setAvatarPrecedent] = useState<string | null>(null);
    const {user} = useAuth();

    const chargerAvatar = async (userId: string) => {
        try {
            const savedUri = await AsyncStorage.getItem(getAvatarKey(userId));
            if (savedUri) setAvatar(savedUri);
            return {success: true};
        } catch (error) {
            return {success: false, message: "Failed to load avatar"};
        }
    };
    
    //Permet de loader l'avatar à partir d'un seul lieu
    useEffect(() => {
        if (!user?.id) {
            setAvatar(null);
            return;
        }
        chargerAvatar(user.id);
    }, [user?.id]);

    const enregistrerUri = (uri: string) => {
        //setUriSauvegarde(uri)
        setAvatarPrecedent(avatar)
        setAvatar(uri);
    } 

    //aidé par IA pour l'eregistrement de l'avatar lors de la création de compte
    //prompt: Once I login the user avatar is no longer, can you help me fix it? 
    const sauvegarderAvatar = async (userId?: string) => {
        const id = userId ?? user?.id
        if (!id) return {success: false, message: "User pas chargé encore"};
        if (!avatar) return {success: false, message: "Pas d'image choisie"};

        try {
            await AsyncStorage.setItem(getAvatarKey(id), avatar);
            return {success: true};
        } catch (error) {
            setAvatar(avatarPrecedent);
            return {success: false, message: "Erreur de la sauvegarde de l'avatar"};
        }
    };

    return (
        <AvatarContexte.Provider value={{avatar, sauvegarderAvatar, enregistrerUri}}>
            {children}
        </AvatarContexte.Provider>
    )
}