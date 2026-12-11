import { Timestamp } from "firebase/firestore";

export interface Mesure {
    coffre: string;
    temperature: number;
    horodatage: Timestamp;
}