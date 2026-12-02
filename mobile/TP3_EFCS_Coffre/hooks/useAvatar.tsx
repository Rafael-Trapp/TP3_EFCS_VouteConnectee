import { useContext } from "react";
import { AvatarContexte } from "../contextes/contexteAvatar";

export const useAvatar = () => {
    const context = useContext(AvatarContexte);
    if (!context) {
        throw new Error(
            "useAvatar doit être contenu dans un AvatarContexteProvider"
        );
    }
    return context;
};