import { Timestamp } from "firebase/firestore";
import { Mesure } from "./mesure";

export interface Coffre {
    idCoffre: string;
    nom: string;
    code: string;
    tempMin: number;
    tempMax: number;
    dateCreation: Timestamp;
    etat: "OUVERT" | "FERME";
    derniereMesure: Mesure | null;
}

export interface CoffreContexteType {
    coffres: Coffre[];
    chargerCoffres: () => Promise<any>;
    creerCoffre: (
    idCoffre: string,
    donnees: DonneesCoffre
    ) => Promise<any>;
    modifierCoffre: (
        idCoffre: string,
        donnees: DonneesCoffre
    ) => Promise<any>;
    obtenirMesures: (idCoffre: string) => Promise<Mesure[]>;
}

export type DonneesCoffre = {
    nom: string;
    code: string;
    tempMin: number;
    tempMax: number;
};
