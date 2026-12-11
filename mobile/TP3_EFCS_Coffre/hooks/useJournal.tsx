import { useContext } from "react";
import { JournalContexte } from "../contextes/contexteJournal";

export const useJournal = () => {
    const value = useContext(JournalContexte);
    if (!value) {
        throw new Error(
            "useJournal doit être contenu dans un JournalContexteProvider"
        );
    }
    return value;    
}