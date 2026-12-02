#include <Arduino.h>
#include "config.h"
#include "composants.h"

bool ancienMouvement = false;

void setup()
{
    Serial.begin(9600);

    initialiserComposants();

    Serial.println("Test du detecteur PIR");
}

void loop()
{
    bool mouvement = mouvementDetecte();

    if (mouvement != ancienMouvement)
    {
        if (mouvement)
        {
            Serial.println("Mouvement detecte !");
            digitalWrite(DEL_JAUNE, HIGH);
        }
        else
        {
            Serial.println("Aucun mouvement");
            digitalWrite(DEL_JAUNE, LOW);
        }

        ancienMouvement = mouvement;
    }
}