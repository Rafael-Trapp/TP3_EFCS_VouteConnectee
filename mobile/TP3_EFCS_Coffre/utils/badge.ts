//fonction génerée par IA pour aider à la comparaison de la liste des coffres de deux badges
//utile lors de la modification d'un badge afin fin de ne pas faire de requete inutile dans Firebase
export function memesCoffres(a: string[], b: string[]): boolean {
    if (a.length !== b.length) return false;
    const ensembleB = new Set(b);
    return a.every((coffre) => ensembleB.has(coffre));
}