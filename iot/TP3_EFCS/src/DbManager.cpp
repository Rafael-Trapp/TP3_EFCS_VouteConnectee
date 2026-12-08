#include "components/DbManager.h"
#include "secrets.h"
#include "addons/TokenHelper.h"
#include <WiFi.h>

DbManager::DbManager()
{
}

// Initialisation Firebase
bool DbManager::begin()
{
    if (initialized)
    {
        return true;
    }

    if (WiFi.status() != WL_CONNECTED)
    {
        return false;
    }

    // Synchronisation de l'heure
    configTime(0, 0, "pool.ntp.org");

    // Configuration Firebase
    config.api_key = FIREBASE_API_KEY;
    config.token_status_callback = tokenStatusCallback;

    // Authentification anonyme
    if (Firebase.signUp(&config, &auth, "", ""))
    {
        Serial.println("Authentification Firebase OK");
    }
    else
    {
        Serial.print("Erreur Firebase : ");
        Serial.println(config.signer.signupError.message.c_str());

        return false;
    }

    Firebase.begin(&config, &auth);
    Firebase.reconnectWiFi(true);

    initialized = true;

    return true;
}

// Verification de la connexion Firebase
bool DbManager::isReady()
{
    return initialized && Firebase.ready();
}

// Recuperation de l'horodatage
String DbManager::getTimestamp()
{
    time_t now = time(nullptr);

    if (now < 1700000000)
    {
        return "";
    }

    struct tm utc;

    gmtime_r(&now, &utc);

    char timestamp[25];

    strftime(
        timestamp,
        sizeof(timestamp),
        "%Y-%m-%dT%H:%M:%SZ",
        &utc
    );

    return String(timestamp);
}