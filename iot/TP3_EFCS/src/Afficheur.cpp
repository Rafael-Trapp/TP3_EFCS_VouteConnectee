#include "components/Afficheur.h"
#include "config.h"

Afficheur::Afficheur()
    :afficheur(CLK, DIO) {}

void Afficheur::initialiser() {
    afficheur.setBrightness(0x0f);
    afficheur.clear();
}

void Afficheur::afficherCode(const int chiffres[], int numerosConfirmes, int chiffreSelectione) {
    uint8_t segments[LONGUEUR_CODE] = {};         

    for (int i = 0; i < numerosConfirmes && i < LONGUEUR_CODE; i++) {
        segments[i] = afficheur.encodeDigit(chiffres[i]); 
    }

    if (numerosConfirmes < LONGUEUR_CODE) {
        segments[numerosConfirmes] = afficheur.encodeDigit(chiffreSelectione);  
    }
    afficheur.setSegments(segments);
}

void Afficheur::viderAfficheur() {
    afficheur.clear();
}

void Afficheur::afficherTirets()
{
    uint8_t tirets[] = {0x40, 0x40, 0x40, 0x40};

    afficheur.setSegments(tirets);
}