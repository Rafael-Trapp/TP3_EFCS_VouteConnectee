#pragma once

#include <Arduino.h>
#include <Firebase_ESP_Client.h>
#include <time.h>
#include "config.h"

struct ConfigurationCoffre
{
    String nom;
    String code;
    float tempMin;
    float tempMax;
};

class ControleurBD
{
public:
    ControleurBD();

    bool initialiser();
    bool estPret();
    String obtenirHorodatage();

    bool lireConfiguration(ConfigurationCoffre &coffre);
    ResultatBadge lireBadge(String uid);

    bool ecrireEvenement(Evenement evenement, String badge = "");
    bool ecrireTemperature(float temperature);

private:
    FirebaseAuth auth;
    FirebaseConfig config;
    FirebaseData fbdo;

    bool initialise = false;

    const char* toString(Evenement evenement);
};