#include <Arduino.h>
#include "components/WifiManager.h"
#include "components/DbManager.h"

SET_LOOP_TASK_STACK_SIZE(16 * 1024);

WifiManager wifiManager;
DbManager dbManager;

bool firebaseInitialise = false;

unsigned long derniereTentative = 0;
unsigned long dernierTest = 0;

String uidTest = "DA9E2607";

void setup()
{
    Serial.begin(9600);
    wifiManager.connectToWifi();
}

void loop()
{
    wifiManager.update();

    if (!wifiManager.isConnected())
    {
        return;
    }

    if (!firebaseInitialise)
    {
        if (millis() - derniereTentative >= 5000)
        {
            derniereTentative = millis();
            firebaseInitialise = dbManager.begin();
        }
    }

    if (!dbManager.isReady())
    {
        return;
    }

    if (millis() - dernierTest >= 5000)
    {
        dernierTest = millis();

        BadgeResultat resultat = dbManager.readBadge(uidTest);

        switch (resultat)
        {
            case BADGE_INCONNU:
                Serial.println("Badge inconnu");
                break;

            case BADGE_REFUSE:
                Serial.println("Badge refuse");
                break;

            case BADGE_AUTORISE:
                Serial.println("Badge autorise");
                break;

            case ERREUR_LECTURE:
                Serial.println("Erreur de lecture");
                break;
        }
    }
}