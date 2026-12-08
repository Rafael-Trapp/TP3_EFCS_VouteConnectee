#pragma once

#include <Arduino.h>
#include <Firebase_ESP_Client.h>
#include <time.h>

class DbManager
{
public:
    DbManager();

    bool begin();
    bool isReady();
    String getTimestamp();

private:
    FirebaseAuth auth;
    FirebaseConfig config;
    FirebaseData fbdo;

    bool initialized = false;
};