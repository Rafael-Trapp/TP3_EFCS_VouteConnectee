#pragma once

#include <Arduino.h>
#include <Adafruit_NeoMatrix.h>

class Matrix
{
public:
    Matrix(int pin);

    void begin();
    void afficherRouge();
    void afficherVert();
    void eteindre();

    void clignoter(bool vert, int nombre);
    void update();
    bool estEnClignotement();

private:
    Adafruit_NeoMatrix matrice;

    bool clignotement = false;
    bool couleurVerte = false;
    bool allumee = false;

    int clignotementsRestants = 0;

    unsigned long dernierChangement = 0;
};