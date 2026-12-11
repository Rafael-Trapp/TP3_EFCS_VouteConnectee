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
String badgeActuel = "";
String dernierBadgeLu = "";
bool badgeAutorise = false;
unsigned long derniereActivite = 0;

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

        coffre.reinitialiser();
        coffre.afficherSaisie(afficheur);

        derniereActivite = millis();

        Serial.println("Etat : SAISIE_CODE");

        break;
        }
}

void verifierBadge()
{
    // Attendre la fin des clignotements
    if (matrice.estEnClignotement())
    {
        return;
    }

    // Si le badge a ete autorise
    if (badgeAutorise)
{
    badgeAutorise = false;

    if (coffre.chercherCoffre(controleurBD))
    {
        changerEtat(SAISIE_CODE);
    }
    else
    {
        Serial.println("Erreur recuperation du code");
        badgeActuel = "";
        matrice.afficherRouge();
    }

    return;
}

    // Lecture du badge NFC
    String uid = nfc.lireBadge();

    if (uid == "")
    {
        dernierBadgeLu = "";
        return;
    }

    // Eviter de lire plusieurs fois le meme badge
    if (uid == dernierBadgeLu)
    {
        return;
    }

    dernierBadgeLu = uid;

    Serial.print("Badge detecte : ");
    Serial.println(uid);

    ResultatBadge resultat = controleurBD.lireBadge(uid);

    switch (resultat)
    {
        case INCONNU:

            Serial.println("Badge inconnu");

            matrice.clignoter(false, 3);

            controleurBD.ecrireEvenement(BADGE_INCONNU, uid);

            break;

        case REFUSE:

            Serial.println("Badge refuse");

            matrice.clignoter(false, 3);

            controleurBD.ecrireEvenement(BADGE_REFUSE, uid);

            break;

        case AUTORISE:

            Serial.println("Badge autorise");

            badgeActuel = uid;
            badgeAutorise = true;

            matrice.clignoter(true, 3);

            break;

        case ERREUR_LECTURE:

            Serial.println("Erreur lecture du badge");

            break;
    }
}

void gererSaisieCode()
{
    // Abandon apres 5 secondes d'inactivite
    if (millis() - derniereActivite >= 5000)
    {
        Serial.println("Saisie abandonnee");

        coffre.reinitialiser();
        badgeActuel = "";

        changerEtat(FERME);

        return;
    }

    // Bouton A : incrementer le chiffre
    if (boutonA.aEteAppuye())
    {
        coffre.incrementerDigit();
        coffre.afficherSaisie(afficheur);

        derniereActivite = millis();
    }

    // Bouton B : confirmer le chiffre
    if (boutonB.aEteAppuye())
    {
        coffre.confirmerNumeroEntre();

        derniereActivite = millis();

        if (coffre.codeEstComplet())
        {
            if (coffre.codeValide())
            {
                Serial.println("Code correct");

                changerEtat(OUVERT);

                controleurBD.ecrireEvenement(
                    OUVERTURE, badgeActuel
                );
            }
            else
            {
                Serial.println("Code errone");

                changerEtat(FERME);
                matrice.clignoter(false, 3);

                controleurBD.ecrireEvenement(
                    CODE_ERRONE, badgeActuel
                );
            }

            coffre.reinitialiser();
            badgeActuel = "";
        }
        else
        {
            coffre.afficherSaisie(afficheur);
        }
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
         verifierBadge();
            break;

        case SAISIE_CODE:

        gererSaisieCode();

        break;
    }
}