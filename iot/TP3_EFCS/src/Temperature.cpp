#pragma once
#include "DHT.h"
 
class controleTemperature {
public:
    controleTemperature();
    void initialiser();
    void mesurerTemperature();
    float getTemperature() const;
    unsigned long getDerniereMesure() const;
private:
    DHT dht;
    float derniereTemp = 0;
    unsigned long derniereMesure = 0;
}; 