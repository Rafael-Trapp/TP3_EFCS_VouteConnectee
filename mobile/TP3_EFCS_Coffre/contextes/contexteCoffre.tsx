import { collection, getDocs } from "firebase/firestore";
import { createContext, useState } from "react";
import { db } from "../firebaseConfig";
import { Coffre, CoffreContexteType } from "../types/coffre";

export const CoffreContexte = createContext<CoffreContexteType | null>(null);

export const CoffreContexteProvider = ({
    children
}: {
    children: React.ReactNode
}) => {

    const [coffres, setCoffres] = useState<Coffre[]>([]);

    //Aide IA pour aller chercher les coffres dans la base de données Firebase Firestore
    //prompt: J'ai besoin d'une fonction qui va chercher les coffres dans la base de données Firebase Firestore.
    const chargerCoffres = async () => {
        try {
            const querySnapshot = await getDocs(
                collection(db, "coffres")
            );

            const listeCoffres: Coffre[] = [];

            querySnapshot.docs.forEach((docSnap) => {
                const data = docSnap.data();

                const coffre: Coffre = {
                    idCoffre: docSnap.id,
                    nom: data.nom,
                    code: data.code,
                    tempMin: data.tempMin,
                    tempMax: data.tempMax,
                    dateCreation: data.dateCreation
                };

                listeCoffres.push(coffre);
            });

            setCoffres(listeCoffres);

            return { succes: true };

        } catch (error) {
            return {
                succes: false,
                message: "Erreur lors du chargement des coffres"
            };
        }
    };

    return (
        <CoffreContexte.Provider value={{
            coffres,
            chargerCoffres
        }}>
            {children}
        </CoffreContexte.Provider>
    );
};