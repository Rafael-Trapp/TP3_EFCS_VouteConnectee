#pragma once

#include <Arduino.h>
#include <Wire.h>
#include <PN532_I2C.h>
#include <PN532.h>

class Nfc
{
public:
    Nfc();

    bool begin();
    String lireBadge();

private:
    PN532_I2C pn532_i2c; // objet permettant de communiquer avec le lecteur NFC en utilisant le protocole I2C, donc les deux broches SDA et SCL.
    PN532 lecteur;

    bool initialise = false;
};