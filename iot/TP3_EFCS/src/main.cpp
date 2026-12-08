#include <Arduino.h>
#include "components/WifiManager.h"
#include "components/DbManager.h"

SET_LOOP_TASK_STACK_SIZE(16 * 1024);

WifiManager wifiManager;
DbManager dbManager;

bool firebaseInitialise = false;
bool testsEffectues = false;

unsigned long derniereTentative = 0;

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

    if (!testsEffectues && dbManager.getTimestamp() != "")
    {
        testsEffectues = true;

        dbManager.writeEvent("FERMETURE");
        dbManager.writeEvent("OUVERTURE", "DA9E2607");
        dbManager.writeEvent("BADGE_INCONNU", "12345678");
        dbManager.writeEvent("BADGE_REFUSE", "DA9E2607");
        dbManager.writeEvent("CODE_ERRONE", "DA9E2607");
        dbManager.writeEvent("TEMP_ALERTE");
        dbManager.writeEvent("MOUVEMENT");

        dbManager.writeMeasure(22.9);
    }
}