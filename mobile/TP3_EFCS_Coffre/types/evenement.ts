import { Timestamp } from "firebase/firestore";

export interface Evenement {
    id: string;
    type: string;
    coffre: string;
    horodatage: Timestamp;
    badge? : string;
    couleur: string;
}