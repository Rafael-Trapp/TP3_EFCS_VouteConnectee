import { Evenement } from "./evenement";

export interface ContexteJournalType {
    evenements: Evenement[];
    chargerEvenements: () => Promise<any>;
    filtrerParCoffre: (coffreId: string) => void;
    filtrerParType: (type: string[]) => void;
}