import { useContext } from "react";
import { CoffreContexte } from "../contextes/contexteCoffre";

export const useCoffres = () => {
    const context = useContext(CoffreContexte);

    if (!context) {
        throw new Error(
            "useCoffres doit être contenu dans un CoffreContexteProvider"
        );
    }

    return context;
};