#pragma once

#include <Arduino.h>
#include <WiFi.h>

class WifiManager
{
public:
    WifiManager();

    void connectToWifi();
    void update();
    bool isConnected() const;

private:
    unsigned long lastAttempt = 0;
};