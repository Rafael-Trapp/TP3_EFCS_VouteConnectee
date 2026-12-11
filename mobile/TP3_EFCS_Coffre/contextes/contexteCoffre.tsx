import { createContext, useState } from "react";
import { db } from "../firebaseConfig";
import { Coffre, CoffreContexteType } from "../types/coffre";
import { Mesure } from "../types/mesure";
import {
    collection,
    getDocs,
    doc,
    getDoc,
    setDoc,
    serverTimestamp,
    updateDoc,
    query,
    where,
    orderBy,
    limit
} from "firebase/firestore";

export const CoffreContexte = createContext<CoffreContexteType | null>(null);

export const CoffreContexteProvider = ({
    children
}: {
    children: React.ReactNode
}) => {

    const [coffres, setCoffres] = useState<Coffre[]>([]);

    const obtenirEtatCoffre = async (
    idCoffre: string
        ): Promise<"OUVERT" | "FERME"> => {

    const requete = query(
        collection(db, "evenements"),
        where("coffre", "==", idCoffre),
        where("type", "in", ["OUVERTURE", "FERMETURE"]),
        orderBy("horodatage", "desc"),
        limit(1)
    );

    const resultat = await getDocs(requete);

    if (resultat.empty) {
        return "OUVERT";
    }

    const evenement = resultat.docs[0].data();

    if (evenement.type === "FERMETURE") {
        return "FERME";
    }

    return "OUVERT";
};
    const obtenirDerniereMesure = async (
    idCoffre: string
): Promise<Mesure | null> => {

    const requete = query(
        collection(db, "mesures"),
        where("coffre", "==", idCoffre),
        orderBy("horodatage", "desc"),
        limit(1)
    );

    const resultat = await getDocs(requete);

    if (resultat.empty) {
        return null;
    }

    const data = resultat.docs[0].data();

    return {
        coffre: data.coffre,
        temperature: data.temperature,
        horodatage: data.horodatage
    };
};

    //Aide IA pour aller chercher les coffres dans la base de données Firebase Firestore
    //prompt: J'ai besoin d'une fonction qui va chercher les coffres dans la base de données Firebase Firestore.
    const chargerCoffres = async () => {
    try {
        const querySnapshot = await getDocs(
            collection(db, "coffres")
        );

        const listeCoffres: Coffre[] = [];

        for (const docSnap of querySnapshot.docs) {

            const data = docSnap.data();

            const etat = await obtenirEtatCoffre(docSnap.id);
            const derniereMesure = await obtenirDerniereMesure(docSnap.id);
            const coffre: Coffre = {
                idCoffre: docSnap.id,
                nom: data.nom,
                code: data.code,
                tempMin: data.tempMin,
                tempMax: data.tempMax,
                dateCreation: data.dateCreation,
                etat: etat,
                derniereMesure: derniereMesure
            };

            listeCoffres.push(coffre);
        }

        setCoffres(listeCoffres);

        return { succes: true };

    } catch (error) {

        console.log(error);

        return {
            succes: false,
            message: "Erreur lors du chargement des coffres"
        };
    }
};

    const creerCoffre = async (
    idCoffre: string,
    donnees: DonneesCoffre
) => {
    try {
        const reference = doc(db, "coffres", idCoffre);
        const document = await getDoc(reference);

        if (document.exists()) {
            return {
                succes: false,
                message: "Cet identifiant existe déjà"
            };
        }

        await setDoc(reference, {
            nom: donnees.nom,
            code: donnees.code,
            tempMin: donnees.tempMin,
            tempMax: donnees.tempMax,
            dateCreation: serverTimestamp()
        });

        await chargerCoffres();

        return { succes: true };

    } catch (error) {
        return {
            succes: false,
            message: "Impossible de créer le coffre"
        };
    }
};
    const modifierCoffre = async (
    idCoffre: string,
    donnees: DonneesCoffre
) => {
    try {
        const reference = doc(db, "coffres", idCoffre);

        await updateDoc(reference, {
            nom: donnees.nom,
            code: donnees.code,
            tempMin: donnees.tempMin,
            tempMax: donnees.tempMax
        });

        await chargerCoffres();

        return { succes: true };

    } catch (error) {
    console.log(error);

    return {
        succes: false,
        message: String(error)
    };
}
};

const obtenirMesures = async (
    idCoffre: string
): Promise<Mesure[]> => {

    const requete = query(
        collection(db, "mesures"),
        where("coffre", "==", idCoffre),
        orderBy("horodatage", "desc"),
        limit(20)
    );

    const resultat = await getDocs(requete);

    const mesures: Mesure[] = [];

    for (const docSnap of resultat.docs) {
        const data = docSnap.data();

        mesures.push({
            coffre: data.coffre,
            temperature: data.temperature,
            horodatage: data.horodatage
        });
    }

    return mesures;
};
    
    

    return (
        <CoffreContexte.Provider value={{
            coffres,
            chargerCoffres,
            creerCoffre,
            modifierCoffre,
            obtenirMesures
        }}>
            {children}
        </CoffreContexte.Provider>
    );
};