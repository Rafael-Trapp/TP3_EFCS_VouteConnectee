#include "components/Led.h"

Led::Led(int pin)
{
    this->pin = pin;
}

void Led::begin()
{
    pinMode(pin, OUTPUT);
    eteindre();
}

void Led::allumer()
{
    digitalWrite(pin, HIGH);
}

void Led::eteindre()
{
    digitalWrite(pin, LOW);
}