#pragma once

#include <Arduino.h>

class Pir
{
public:
    Pir(int pin);

    void begin();
    bool mouvementDetecte();

private:
    int pin;
};