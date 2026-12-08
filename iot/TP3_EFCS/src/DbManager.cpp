#include "components/DbManager.h"
#include "secrets.h"
#include "addons/TokenHelper.h"
#include <WiFi.h>

// Constructeur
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

    // Synchronisation NTP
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

// Verification de Firebase
bool DbManager::isReady()
{
    return initialized && Firebase.ready();
}

// Recuperation de l'horodatage
// Question  de mon utilisation de l'IA :
// "Comment recuperer la date et l'heure actuelles sur
// un ESP32 et les convertir dans un format compatible
// avec les timestamps de Firestore ?"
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

// Lecture de la configuration du coffre
bool DbManager::readConfig(CoffreConfig &coffre)
{
    if (!isReady())
    {
        return false;
    }

    String chemin = "coffres/";
    chemin += ID_COFFRE;

    if (!Firebase.Firestore.getDocument(
        &fbdo,
        FIREBASE_PROJECT_ID,
        "",
        chemin.c_str(),
        ""))
    {
        Serial.print("Erreur lecture coffre : ");
        Serial.println(fbdo.errorReason());

        return false;
    }

    // Question de mon utilisation de l'IA :
    // "Comment extraire les valeurs des champs d'un
    // document Firestore a partir de sa reponse JSON ?"
    FirebaseJson json;
    FirebaseJsonData data;

    json.setJsonData(fbdo.payload());

    CoffreConfig resultat;

    // Nom
    json.get(data, "fields/nom/stringValue");

    if (!data.success)
    {
        return false;
    }

    resultat.nom = data.stringValue;

    // Code
    json.get(data, "fields/code/stringValue");

    if (!data.success)
    {
        return false;
    }

    resultat.code = data.stringValue;

    // Temperature minimale
    json.get(data, "fields/tempMin/integerValue");

    if (data.success)
    {
        resultat.tempMin = data.stringValue.toFloat();
    }
    else
    {
        json.get(data, "fields/tempMin/doubleValue");

        if (!data.success)
        {
            return false;
        }

        resultat.tempMin = data.doubleValue;
    }

    // Temperature maximale
    json.get(data, "fields/tempMax/integerValue");

    if (data.success)
    {
        resultat.tempMax = data.stringValue.toFloat();
    }
    else
    {
        json.get(data, "fields/tempMax/doubleValue");

        if (!data.success)
        {
            return false;
        }

        resultat.tempMax = data.doubleValue;
    }

    resultat.tempMin = data.stringValue.toFloat();

    // Temperature maximale
    json.get(data, "fields/tempMax/integerValue");

    if (!data.success)
    {
        json.get(data, "fields/tempMax/doubleValue");
    }

    if (!data.success)
    {
        return false;
    }

    resultat.tempMax = data.stringValue.toFloat();

    coffre = resultat;

    return true;
}