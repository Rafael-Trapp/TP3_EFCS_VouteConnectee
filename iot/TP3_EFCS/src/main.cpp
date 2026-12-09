#include <Arduino.h>
#include "config.h"
#include "components/WifiManager.h"
#include "components/ControleurBD.h"
#include "components/Afficheur.h"
#include "components/Bouton.h"
#include "components/Servo.h"
#include "components/Temperature.h"
#include "components/ControleurBD.h"
#include "components/Surveillance.h"
#include "components/Pir.h"
#include "components/Led.h"


SET_LOOP_TASK_STACK_SIZE(16 * 1024);

void changerEtat(Etat nouvelEtat);

Etat etatActuel = NON_ENREGISTRE;
Etat etatPrecedent = NON_ENREGISTRE;
unsigned long tempsEntreEtat = 0;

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
Surveillance surveillance(
    controleurTemperature,
    controleurBD,
    coffre,
    pir,
    delBlanche
);



bool firebaseInitialise = false;
bool testsEffectues = false;

unsigned long derniereTentative = 0;

void setup()
{
    Serial.begin(9600);

    afficheur.initialiser();
    servo.initialiser();
    controleurTemperature.initialiser();

    wifiManager.connectToWifi();
    pir.begin();
    delBlanche.begin();
}

bool testCoffreEffectue = false;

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

    surveillance.update(FERME);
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
  etatPrecedent = etatActuel;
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