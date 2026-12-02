#include <Arduino.h>
#include "config.h"
#include "composants.h"

unsigned long derniereMesure = 0;
const unsigned long intervalleMesure = 2000;

void setup()
{
    Serial.begin(9600);
    initialiserComposants();
}

void loop()
{
    if (millis() - derniereMesure >= intervalleMesure)
    {
        derniereMesure = millis();

        float temperature = lireTemperature();

        if (isnan(temperature))
        {
            Serial.println("Erreur de lecture DHT22");
        }
        else
        {
            Serial.print("Temperature : ");
            Serial.print(temperature);
            Serial.println(" C");
        }
    }
}