#include "components/Servo.h"
#include "config.h"

ServoMoteur::ServoMoteur() {}

void ServoMoteur::initialiser() {
    servo.attach(PIN_SERVO);
}

void ServoMoteur::verrouiller() {
    servo.write(POSITION_FERME);
}

void ServoMoteur::deverrouiller() {
    servo.write(POSITION_OUVERT);
}