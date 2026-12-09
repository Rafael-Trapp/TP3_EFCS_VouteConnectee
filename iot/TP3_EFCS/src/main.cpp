#include <Arduino.h>
#include "config.h"
#include "components/WifiManager.h"
#include "components/ControleurBD.h"
#include "components/Afficheur.h"
#include "components/Bouton.h"
#include "components/Servo.h"
#include "components/Temperature.h"
#include "components/ControleurBD.h"

SET_LOOP_TASK_STACK_SIZE(16 * 1024);

void changerEtat(Etat nouvelEtat);

Etat etatActuel = NON_ENREGISTRE;
Etat etatPrecdent = NON_ENREGISTRE;
unsigned long tempsEntreEtat = 0;

WifiManager wifiManager;
ControleurBD controleurBD;
Afficheur afficheur;
Bouton boutonA(BOUTON_A);
Bouton boutonB(BOUTON_B);
ServoMoteur servo;
ControleTemperature controleurTemperature;



bool firebaseInitialise = false;
bool testsEffectues = false;

unsigned long derniereTentative = 0;

void setup()
{
    Serial.begin(9600);

    afficheur.initialiser();
    servo.initialiser();
    controleurTemperature.initialiser();
    controleurBD.initialiser();

    wifiManager.connectToWifi();
}

void loop()
{
    wifiManager.update();


    if (!firebaseInitialise)
    {
        if (millis() - derniereTentative >= 5000)
        {
            derniereTentative = millis();
            firebaseInitialise = controleurBD.initialiser();
        }
    }

    if (!controleurBD.estPret())
    {
        return;
    }

    if (!testsEffectues && controleurBD.obtenirHorodatage() != "")
{
    testsEffectues = true;

    controleurBD.ecrireEvenement(FERMETURE);
    controleurBD.ecrireEvenement(OUVERTURE, "DA9E2607");
    controleurBD.ecrireEvenement(BADGE_INCONNU, "12345678");
    controleurBD.ecrireEvenement(BADGE_REFUSE, "DA9E2607");
    controleurBD.ecrireEvenement(CODE_ERRONE, "DA9E2607");
    controleurBD.ecrireEvenement(TEMP_ALERTE);
    controleurBD.ecrireEvenement(MOUVEMENT);

    controleurBD.ecrireTemperature(22.9);
}
}

/*void loop() {
  boutonA.update();
  boutonB.update();

  switch (etatActuel)
  {
  case NON_ENREGISTRE:
    break;
  case OUVERT:
    break;
  case FERME:
    break;
  case SAISIE_CODE:
    break;
  default:
    break;
  }
}*/

void changerEtat(Etat nouvelEtat) {
  etatPrecdent = etatActuel;
  etatActuel = nouvelEtat;
  tempsEntreEtat = millis();
  boutonA.reinitialiser();
  boutonB.reinitialiser();
  afficheur.viderAfficheur();

  switch (etatActuel)
  {
  case NON_ENREGISTRE:

    break;
  case OUVERT:
    break;
  case FERME:
    break;
  case SAISIE_CODE:
    break;
  default:
    break;
  }
}