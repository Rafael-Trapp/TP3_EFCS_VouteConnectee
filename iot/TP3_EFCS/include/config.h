#include "DHT.h"

#ifndef CONFIG_H
#define CONFIG_H

// Boutons
#define BOUTON_A 32
#define BOUTON_B 33

// Afficheur TM1637
#define CLK 18
#define DIO 19

// Matrice 8x8
#define PIN_MATRICE 13

// Servomoteur
#define PIN_SERVO 25
const int POSITION_OUVERT = 0;
const int POSITION_FERME = 180;

// Lecteur NFC
#define NFC_SDA 21
#define NFC_SCL 22

// DELs
#define DEL_VERTE 26
#define DEL_BLANCHE 27
#define DEL_JAUNE 23

// Capteurs
#define PIN_DHT 4
#define TYPE_DHT DHT22

// Detecteur de mouvement
#define PIN_PIR 34

const int LONGUEUR_CODE = 4;

const int DEBOUNCE_MS = 50;

enum Etat {
           NON_ENREGISTRE, 
           OUVERT, 
           FERME, 
           SAISIE_CODE
        };

enum Evenement {
            OUVERTURE, 
            FERMETURE, 
            BADGE_INCONNU,
            BADGE_REFUSE, 
            CODE_ERRONE, 
            TEMP_ALERTE, 
            MOUVEMENT
        };

enum ResultatBadge {
            INCONNU,
            REFUSE,
            AUTORISE,
            ERREUR_LECTURE
        };

        
struct ConfigurationCoffre{
    String nom;
    String code;
    float tempMin;
    float tempMax;
};

#endif