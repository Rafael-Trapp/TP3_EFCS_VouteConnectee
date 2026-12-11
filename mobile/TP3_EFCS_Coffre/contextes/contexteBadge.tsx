import { collection, deleteDoc, doc, getDocs, orderBy, query, setDoc, Timestamp, updateDoc, where } from "firebase/firestore";
import { createContext, useState } from "react";
import { db } from "../firebaseConfig";
import { Badge, BadgeContexteType } from "../types/badge";
import { memesCoffres } from "../utils/badge";
import formaterDate from "../utils/conversionDate";

export const BadgeContexte = createContext<BadgeContexteType | null>(null);

export const BadgeContexteProvider = ({
    children
} : {
    children: React.ReactNode   
}) => {
    const [badgesConnus, setBadgesConnus] = useState<Badge[]>([]);
    const [badgesInconnus, setBadgesInconnus] = useState<Badge[]>([]);

    const chargerBadges = async () => {
        let badgesConnusTrouves: Badge[] = []

        try {
            const q = query(collection(db, "badges"));
            const querySnapshot = await getDocs(q);
            badgesConnusTrouves = querySnapshot.docs.map((docSnap) => ({
                uid: docSnap.id,
                ...docSnap.data()
            })) as Badge[];
            setBadgesConnus(badgesConnusTrouves);
        } catch (error) {
            return {succes: false, message: 'Erreur lors du chargement des badges identifié' };
        }

        //aidé par IA pour empêcher le badge de reapparaitre dans les badges non identifié au prochain chargement
        //prompt: J'ai un bug où certains badges re apparaissent dans la mauvaise section (section des bages non identifié)
        //lorsque je reload l'app
        try {
            const q = query(collection(db, "evenements"), where("type", "==", "BADGE_INCONNU"), orderBy("horodatage", "desc"));
            const querySnapshot = await getDocs(q);
            const uidsConnus = new Set(badgesConnusTrouves.map((b) => b.uid));
            const uidsVus = new Set<string>();
            const badgesInconnusTrouves: Badge[] = [];

            querySnapshot.docs.forEach((docSnap) => {
                const data = docSnap.data();
                const uid = data.badge as string | undefined;
                const horodatage = data.horodatage as Timestamp;
                // ignore les événements sans badge, les badges déjà assignés et les doublons
                if (!uid || uidsConnus.has(uid) || uidsVus.has(uid)) return;
                uidsVus.add(uid);
                badgesInconnusTrouves.push({ uid, nom: "", coffres: [], actif: false, derniereTentative: formaterDate(horodatage) });
            });

            setBadgesInconnus(badgesInconnusTrouves);
        } catch (error) {
            return {succes: false, message: 'Erreur lors du chargement des badges non identifié' };
        }

        return {succes: true};
    }

    const assignerBadge = async (badgeUid: string, nom: string, coffres: string[], actif: boolean) => {
        const badge = badgesInconnus.find((b) => b.uid === badgeUid);
        if (!badge) return {succes: false, message: 'Badge non présent dans le système'};

        if (coffres.length === 0) return {succes: false, message: 'Veuillez assigner le badge à 1 coffre minimalement...'}
        const badgeAssigne : Badge = { uid: badgeUid, nom: nom, coffres: coffres, actif: actif }
        try {
            await setDoc(doc(db, "badges", badgeUid), {
                nom: badgeAssigne.nom,
                coffres: badgeAssigne.coffres,
                actif: badgeAssigne.actif
            });
            //utilisation de prev pour laisser faire React redessiner l'UI lors des changements
            setBadgesInconnus((prev) => prev.filter((badge) => badge.uid !== badgeUid));
            setBadgesConnus((prev) => [...prev, badgeAssigne]);
            return {succes: true};
        } catch (error) {
            return {succes: false, message: 'Erreur lors de l`assignation d`un badge'};
        }
    }

    const modifierBadge = async (badgeUid: string, nom: string, coffres: string[], actif: boolean) => {
        const badge = badgesConnus.find((b) => b.uid === badgeUid);
        if (!badge) return {succes: false, message: 'Badge non présent dans le système'};

        if (badge.nom === nom && badge.actif === actif && memesCoffres(badge.coffres, coffres)) {
            return {succes: true};
        }

        try {
            await updateDoc(doc(db, "badges", badgeUid), { nom, coffres, actif });
            setBadgesConnus((prev) =>
                prev.map((b) => b.uid === badgeUid ? { ...b, nom, coffres, actif } : b)
            );
            return {succes: true};
        } catch (error) {
            return {succes: false, message: 'Erreur lors de la modification du badge'};
        }
    }

    const supprimerBadge = async (badgeUid: string) => {
        const badge = badgesConnus.find((b) => b.uid === badgeUid);
        if (!badge) return {succes: false, message: 'Badge non présent dans le système'};

        try {
            await deleteDoc(doc(db, "badges", badgeUid));
            setBadgesConnus((prev) => prev.filter((b) => b.uid !== badgeUid));
            return {succes: true};
        } catch (error) {
            return {succes: false, message: 'Erreur lors de la suppression du Badge'};
        }
    }

    return (
        <BadgeContexte.Provider value={{badgesConnus, badgesInconnus, chargerBadges, assignerBadge, modifierBadge, supprimerBadge}}>
            {children}
        </BadgeContexte.Provider>
    )
}