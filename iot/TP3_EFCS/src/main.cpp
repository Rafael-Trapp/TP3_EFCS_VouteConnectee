#include <Arduino.h>
#include "components/WifiManager.h"
#include "components/DbManager.h"

// Augmentation de la pile pour Firebase
SET_LOOP_TASK_STACK_SIZE(16 * 1024);

WifiManager wifiManager;
DbManager dbManager;

bool wifiAffiche = false;
bool firebaseInitialise = false;
bool firebaseAffiche = false;
bool heureAffichee = false;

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
        wifiAffiche = false;
        return;
    }

    // Verification WiFi
    if (!wifiAffiche)
    {
        Serial.println("WiFi connecte !");
        Serial.println(WiFi.localIP());

        wifiAffiche = true;
    }

    // Initialisation Firebase
    if (!firebaseInitialise)
    {
        if (millis() - derniereTentative >= 5000)
        {
            derniereTentative = millis();

            firebaseInitialise = dbManager.begin();
        }
    }

    // Verification Firebase
    if (dbManager.isReady() && !firebaseAffiche)
    {
        Serial.println("Firebase pret !");

        firebaseAffiche = true;
    }

    // Verification NTP
    if (!heureAffichee)
    {
        String timestamp = dbManager.getTimestamp();

        if (timestamp != "")
        {
            Serial.print("Horodatage : ");
            Serial.println(timestamp);

            heureAffichee = true;
        }
    }
}