#include <Arduino.h>
#include "components/WifiManager.h"
#include "components/DbManager.h"

SET_LOOP_TASK_STACK_SIZE(16 * 1024);

WifiManager wifiManager;
DbManager dbManager;

CoffreConfig coffre;

bool wifiAffiche = false;
bool firebaseInitialise = false;
bool firebaseAffiche = false;
bool coffreLu = false;

unsigned long derniereTentative = 0;
unsigned long derniereLecture = 0;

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

    if (!dbManager.isReady())
    {
        return;
    }

    if (!firebaseAffiche)
    {
        Serial.println("Firebase pret !");
        firebaseAffiche = true;
    }

    // Lecture de la configuration
    if (!coffreLu && millis() - derniereLecture >= 5000)
    {
        derniereLecture = millis();

        if (dbManager.readConfig(coffre))
        {
            Serial.println("Coffre trouve !");
            Serial.println("Nom : ");
            Serial.println(coffre.nom);
            Serial.print("Temperature min : ");
            Serial.println(coffre.tempMin);

            Serial.print("Temperature max : ");
            Serial.println(coffre.tempMax);

            Serial.println("Code recupere avec succes");

            coffreLu = true;
        }
        else
        {
            Serial.println("Coffre non accessible");
        }
    }
}