import { useContext } from "react";
import { BadgeContexte } from "../contextes/contexteBadge";

export const useBadges = () => {
    const context = useContext(BadgeContexte);
    if (!context) {
        throw new Error(
            "useBadges doit être contenu dans un BadgeContexteProvider"
        );
    }
    return context;
};