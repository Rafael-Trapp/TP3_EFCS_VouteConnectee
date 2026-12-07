#include <Arduino.h>
#include "config.h"
#include "composants.h"

void setup()
{
    Serial.begin(9600);
    initialiserComposants();
    afficherTirets();
}

void loop()
{
}