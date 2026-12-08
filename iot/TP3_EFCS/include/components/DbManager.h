#pragma once

#include <Arduino.h>
#include <Firebase_ESP_Client.h>
#include <time.h>

struct CoffreConfig
{
    String nom;
    String code;
    float tempMin;
    float tempMax;
};

enum BadgeResultat
{
    BADGE_INCONNU,
    BADGE_REFUSE,
    BADGE_AUTORISE,
    ERREUR_LECTURE
};

class DbManager
{
public:
    DbManager();

    bool begin();
    bool isReady();
    String getTimestamp();

    bool readConfig(CoffreConfig &coffre);
    BadgeResultat readBadge(String uid);
    bool writeEvent(String type, String badge = "");
    bool writeMeasure(float temperature);

private:
    FirebaseAuth auth;
    FirebaseConfig config;
    FirebaseData fbdo;

    bool initialized = false;
};