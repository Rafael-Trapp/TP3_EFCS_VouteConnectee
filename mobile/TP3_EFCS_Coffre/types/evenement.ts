import { Timestamp } from "firebase/firestore";

export interface Evenement {
    type: string;
    coffre: string;
    horodatage: Timestamp;
    badgeUid? : string;
    color: string;
}