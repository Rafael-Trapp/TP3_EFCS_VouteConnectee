#pragma once
#include <Firebase_ESP_Client.h>

class ControleurBD {
public:
    ControleurBD();
    void initialiser();
    void ecrireEvenement(Evenement evenement, string coffreId, string badge);
    void ecrireTemperature(float temp const , string coffreId);

private:
    FirebaseAuth auth;
    FirebaseConfig config;
    FirebaseData fbdo;
    const char* toString(Evenement evenement);
};