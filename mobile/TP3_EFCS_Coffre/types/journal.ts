import { Evenement } from "./evenement";

export type CategorieFiltre = "coffre" | "type";

export interface ContexteJournalType {
    evenements: Evenement[];
    evenementsFiltres: Evenement[];
    chargerEvenements: () => Promise<any>;
    filtrer: (categorie: CategorieFiltre, texte: string) => void;
}