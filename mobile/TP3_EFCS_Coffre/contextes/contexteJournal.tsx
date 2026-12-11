import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { createContext, useState } from "react";
import { db } from "../firebaseConfig";
import { Evenement } from "../types/evenement";
import { CategorieFiltre, ContexteJournalType } from "../types/journal";

export const JournalContexte = createContext<ContexteJournalType | null>(null);

function renomerEvenement(type: string) : string{
    switch (type) {
        case "OUVERTURE":       return "Ouverture";
        case "FERMETURE":       return "Fermeture";
        case "BADGE_INCONNU":    return "Badge Inconnu";
        case "BADGE_REFUSE":    return "Badge refusé";
        case "CODE_ERRONE":     return "Code erroné";
        case "TEMP_ALERTE":     return "Alerte de température";
        case "MOUVEMENT":       return "Mouvement détecté";
        default: break;
    }
    return "Evenement Inconnu";
}

function assignerCouleur(type: string) : string {
    switch (type) {
        case "OUVERTURE":       return "#32db2a";
        case "FERMETURE":       return "#464646";
        case "BADGE_INCONNU":    return "#2152f1";
        case "BADGE_REFUSE":    return "#d63030";
        case "CODE_ERRONE":     return "#e1e506";
        case "TEMP_ALERTE":     return "#eeaf05";
        case "MOUVEMENT":       return "#7713fa";
        default: break;
    }
    return "#000000";
}

export const JournalContexteProvider = ({
    children
} : {
    children: React.ReactNode
}) => {

    const [evenements, setEvenements] = useState<Evenement[]>([]);
    const [evenementsFiltres, setEvenementsFiltres] = useState<Evenement[]>([]);
    const LIMITES_EVENEMENT_CHARGES = 50;

    //inspiré de la méthode chargerBadges dans le contexte des badges
    const chargerEvenements = async () => {
        try {
            const q = query(collection(db, "evenements"), orderBy("horodatage", "desc"), limit(LIMITES_EVENEMENT_CHARGES));
            const querySnapshot = await getDocs(q);
            const listeEvenement: Evenement[] = [];

            querySnapshot.docs.forEach((docSnap) => {
                //utilisation IA afin de acquérir les valeurs retournés par la requete (je melangeais docSnap avec data())
                //prompt: Quand je fais docSnap.type par exemple ça me retourne une erreur et ce pour tous les champs. Pourquoi?
                const data = docSnap.data();
                const evenement : Evenement ={
                    id: docSnap.id,
                    type: renomerEvenement(data.type),
                    coffre: data.coffre,
                    horodatage: data.horodatage,
                    badge: data.badge,
                    couleur: assignerCouleur(data.type),
                }
                listeEvenement.push(evenement);
            })
            setEvenements(listeEvenement);
            setEvenementsFiltres(listeEvenement);
            return {succes: true};
        } catch (error) {
            return {succes: false, message: 'Erreur lors du chargement des evenements' };
        }
    }

    const filtrer = (categorie: CategorieFiltre, texte: string) => {
        const recherche = texte.toLowerCase();
        setEvenementsFiltres(
            evenements.filter((evenement) => evenement[categorie].toLowerCase().includes(recherche))
        );
    }

    return (
        <JournalContexte.Provider value={{evenements, evenementsFiltres, chargerEvenements, filtrer}}>
            {children}
        </JournalContexte.Provider>
    )
}