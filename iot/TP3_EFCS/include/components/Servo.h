#pragma once
#include <ESP32Servo.h>

class ServoMoteur {
public:
    ServoMoteur();
    void initialiser();
    void deverrouiller();
    void verrouiller();  
private:
    Servo servo;
};