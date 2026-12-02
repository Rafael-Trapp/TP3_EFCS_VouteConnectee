#ifndef COMPOSANTS_H
#define COMPOSANTS_H

#include <Arduino.h>

// Initialisation
void initialiserComposants();

// DELs
void afficherEtatCoffre(bool ouvert);
void afficherJumelage(bool jumele);

// Servomoteur
void positionnerServo(bool ouvert);

// Afficheur TM1637
void afficherNombre(int nombre);
void viderAfficheur();
void afficherTirets();

// Matrice 8x8
void afficherMatriceRouge();
void afficherMatriceVerte();
void eteindreMatrice();

// NFC
String lireBadge();

// Capteur de temperature
float lireTemperature();

// Detecteur de mouvement
bool mouvementDetecte();
#endif