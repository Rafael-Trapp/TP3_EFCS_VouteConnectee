#pragma once
#include <ESP32Servo.h>

class ServoMoteur {
public:
    ServoMoteur();
    void initialiser();
    void deverrouiller();
    void verrouiller();
    void update();
    bool estEnRotation() const;

private:
    Servo servo;

    bool enRotation = false;
    bool estVerrouille = false;
    bool positionInitialisee = false;

    unsigned long debutRotation = 0;
};