#pragma once

#include <Arduino.h>

class Led
{
public:
    Led(int pin);

    void begin();
    void allumer();
    void eteindre();

private:
    int pin;
};