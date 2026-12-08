#include "components/WifiManager.h"
#include "secrets.h"

WifiManager::WifiManager()
{
}

void WifiManager::connectToWifi()
{
    WiFi.mode(WIFI_STA);
    WiFi.disconnect(true);

    delay(1000);

    WiFi.mode(WIFI_STA);
    WiFi.setAutoReconnect(true);

    WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

    lastAttempt = millis();

    Serial.println("Connexion WiFi...");
}

bool WifiManager::isConnected() const
{
    return WiFi.status() == WL_CONNECTED;
}

void WifiManager::update()
{
    if (!isConnected())
    {
        if (millis() - lastAttempt >= 5000)
        {
            lastAttempt = millis();

            Serial.print("Statut WiFi : ");
            Serial.println(WiFi.status());
        }
    }
}