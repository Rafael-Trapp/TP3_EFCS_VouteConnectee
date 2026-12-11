
export interface Badge {
    uid: string;
    nom: string;
    coffres: string[];
    actif: boolean;
    derniereTentative?: string;
}

export interface BadgeContexteType {
    badgesConnus: Badge[];
    badgesInconnus: Badge[];
    chargerBadges: () => Promise<any>;
    assignerBadge: (badgeUid: string, nom: string, coffres: string[], actif: boolean) => Promise<any>;
    modifierBadge: (badgeUid: string, nom: string, coffres: string[], actif: boolean) => Promise<any>;
    supprimerBadge: (badgeUid: string) => Promise<any>; 
}