#include "components/Pir.h"

Pir::Pir(int pin)
{
    this->pin = pin;
}

void Pir::begin()
{
    pinMode(pin, INPUT);
}

bool Pir::mouvementDetecte()
{
    return digitalRead(pin) == HIGH;
}