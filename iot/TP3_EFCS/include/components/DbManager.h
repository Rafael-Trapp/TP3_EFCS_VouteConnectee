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

class DbManager
{
public:
    DbManager();

    bool begin();
    bool isReady();
    String getTimestamp();

    bool readConfig(CoffreConfig &coffre);

private:
    FirebaseAuth auth;
    FirebaseConfig config;
    FirebaseData fbdo;

    bool initialized = false;
};