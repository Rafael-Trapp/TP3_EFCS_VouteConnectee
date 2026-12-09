#include "components/Temperature.h"
#include "config.h"

ControleTemperature::ControleTemperature() 
    : dht(PIN_DHT, TYPE_DHT) {}

void ControleTemperature::initialiser() {
    dht.begin();
}

void ControleTemperature::mesurerTemperature() {
    float tempC = dht.readTemperature();

    if (isnan(tempC)) {
        // à gerer plus tard
        return;
    }
    derniereMesure = millis();
    derniereTemp = tempC;
}

float ControleTemperature::getTemperature() const {
    return derniereTemp;
}

unsigned long ControleTemperature::getDerniereMesure() const {
    return derniereMesure;
}