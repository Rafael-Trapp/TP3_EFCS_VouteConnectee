#include <Arduino.h>
#include "config.h"
#include "components/WifiManager.h"
#include "components/ControleurBD.h"
#include "components/Afficheur.h"
#include "components/Bouton.h"
#include "components/Servo.h"
#include "components/Temperature.h"
#include "components/Surveillance.h"
#include "components/Pir.h"
#include "components/Led.h"
#include "components/Coffre.h"
#include "components/Matrix.h"
#include "components/Nfc.h"

SET_LOOP_TASK_STACK_SIZE(16 * 1024);

Etat etatActuel = NON_ENREGISTRE;

WifiManager wifiManager;
ControleurBD controleurBD;
Afficheur afficheur;
Bouton boutonA(BOUTON_A);
Bouton boutonB(BOUTON_B);
ServoMoteur servo;
Coffre coffre;
ControleTemperature controleurTemperature;
Pir pir(PIN_PIR);
Led delBlanche(DEL_BLANCHE);
Led delVerte(DEL_VERTE);
Led delJaune(DEL_JAUNE);
Matrix matrice(PIN_MATRICE);
Nfc nfc;

Surveillance surveillance(
    controleurTemperature,
    controleurBD,
    coffre,
    pir,
    delBlanche
);

bool firebaseInitialise = false;
unsigned long derniereTentative = 0;

void changerEtat(Etat nouvelEtat)
{
    etatActuel = nouvelEtat;

    boutonA.reinitialiser();
    boutonB.reinitialiser();
    afficheur.viderAfficheur();

    switch (etatActuel)
    {
        case NON_ENREGISTRE:
            servo.deverrouiller();
            delVerte.allumer();
            delBlanche.eteindre();
            delJaune.eteindre();
            matrice.eteindre();
            afficheur.afficherTirets();
            Serial.println("Etat : NON_ENREGISTRE");
            break;

        case OUVERT:
            servo.deverrouiller();
            delVerte.allumer();
            delBlanche.eteindre();
            delJaune.allumer();
            matrice.eteindre();
            Serial.println("Etat : OUVERT");
            break;

        case FERME:
            servo.verrouiller();
            delVerte.eteindre();
            delBlanche.allumer();
            delJaune.allumer();
            matrice.afficherRouge();
            Serial.println("Etat : FERME");
            break;

        case SAISIE_CODE:
            break;
    }
}

void setup()
{
    Serial.begin(9600);

    afficheur.initialiser();
    servo.initialiser();
    boutonA.initialiser();
    boutonB.initialiser();
    controleurTemperature.initialiser();

    pir.begin();
    delVerte.begin();
    delBlanche.begin();
    delJaune.begin();
    matrice.begin();
    nfc.begin();

    changerEtat(NON_ENREGISTRE);
    wifiManager.connectToWifi();
}

void loop()
{
    wifiManager.update();

    if (!firebaseInitialise && wifiManager.isConnected())
    {
        if (millis() - derniereTentative >= 5000)
        {
            derniereTentative = millis();
            firebaseInitialise = controleurBD.initialiser();
        }
    }

    controleurBD.estPret();

    boutonA.update();
    boutonB.update();
    matrice.update();
    surveillance.update(etatActuel);

    switch (etatActuel)
    {
        case NON_ENREGISTRE:
            if (coffre.coffreObtenu())
            {
                changerEtat(OUVERT);
            }
            break;

        case OUVERT:
            if (boutonA.aEteAppuye())
            {
                changerEtat(FERME);
                controleurBD.ecrireEvenement(FERMETURE);
            }
            break;

        case FERME:
            break;

        case SAISIE_CODE:
            break;
    }
}