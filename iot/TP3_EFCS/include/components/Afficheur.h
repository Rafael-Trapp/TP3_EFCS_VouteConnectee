#pragma once
#include <TM1637Display.h>

class Afficheur {
public:
    Afficheur();
    void initialiser();
    void afficherCode(const int chiffres[], int numerosConfirmes, int chiffreSelectione);
    void viderAfficheur();
    void afficherTirets();
private:
    TM1637Display afficheur;
};