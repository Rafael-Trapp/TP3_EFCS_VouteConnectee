#include "components/Servo.h"
#include "config.h"

ServoMoteur::ServoMoteur() {}

void ServoMoteur::initialiser()
{
    servo.attach(PIN_SERVO);
    servo.write(90);

    estVerrouille = false;
    positionInitialisee = true;
}

void ServoMoteur::verrouiller()
{
    if (positionInitialisee && estVerrouille)
    {
        return;
    }

    servo.write(180);

    debutRotation = millis();
    enRotation = true;
    estVerrouille = true;
    positionInitialisee = true;
}

void ServoMoteur::deverrouiller()
{
    if (positionInitialisee && !estVerrouille)
    {
        return;
    }

    servo.write(0);

    debutRotation = millis();
    enRotation = true;
    estVerrouille = false;
    positionInitialisee = true;
}

void ServoMoteur::update()
{
    if (enRotation && millis() - debutRotation >= 300)
    {
        servo.write(90);
        enRotation = false;
    }
}

bool ServoMoteur::estEnRotation() const
{
    return enRotation;
}
