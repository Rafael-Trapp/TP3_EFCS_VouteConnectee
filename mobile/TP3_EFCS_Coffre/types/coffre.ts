import { Timestamp } from "firebase/firestore";

export interface Coffre {
    idCoffre: string;
    nom: string;
    code: string;
    tempMin: number;
    tempMax: number;
    dateCreation: Timestamp;
}

export interface CoffreContexteType {
    coffres: Coffre[];
    chargerCoffres: () => Promise<any>;
}