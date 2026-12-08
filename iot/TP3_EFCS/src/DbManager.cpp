#include "components/DbManager.h"
#include "secrets.h"
#include "addons/TokenHelper.h"
#include <WiFi.h>
#include <math.h>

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

// Lecture et validation du badge
BadgeResultat DbManager::readBadge(String uid)
{
    if (!isReady())
    {
        return ERREUR_LECTURE;
    }

    String chemin = "badges/";
    chemin += uid;

    if (!Firebase.Firestore.getDocument(
        &fbdo,
        FIREBASE_PROJECT_ID,
        "",
        chemin.c_str(),
        ""))
    {
        if (fbdo.httpCode() == 404)
        {
            return BADGE_INCONNU;
        }

        Serial.println(fbdo.errorReason());

        return ERREUR_LECTURE;
    }

    FirebaseJson json;
    FirebaseJsonData data;

    json.setJsonData(fbdo.payload());

    // Verification du statut actif
    json.get(data, "fields/actif/booleanValue");

    if (!data.success)
    {
        return ERREUR_LECTURE;
    }

    if (!data.boolValue)
    {
        return BADGE_REFUSE;
    }

    // Recuperation des coffres autorises
    json.get(data, "fields/coffres/arrayValue/values");

    if (!data.success)
    {
        return BADGE_REFUSE;
    }

    // Question explicative :
    // "Comment parcourir un tableau retourne par Firestore
    // pour verifier si un identifiant est present ?"

    FirebaseJsonArray coffresAutorises;
    data.getArray(coffresAutorises);

    for (size_t i = 0; i < coffresAutorises.size(); i++)
    {
        String cheminCoffre = "fields/coffres/arrayValue/values/[";
        cheminCoffre += String(i);
        cheminCoffre += "]/stringValue";

        json.get(data, cheminCoffre);

        if (data.success && data.stringValue == ID_COFFRE)
        {
            return BADGE_AUTORISE;
        }
    }

    return BADGE_REFUSE;
}

// Code genere avec l'assistance de ChatGPT.
// Question explicative :
// "Comment creer un document Firestore avec un identifiant
// automatique et un champ de type timestamp ?"
bool DbManager::writeEvent(String type, String badge)
{
    if (!isReady())
    {
        return false;
    }

    String timestamp = getTimestamp();

    if (timestamp == "")
    {
        return false;
    }

    FirebaseJson json;

    json.set("fields/type/stringValue", type);
    json.set("fields/coffre/stringValue", ID_COFFRE);
    json.set("fields/horodatage/timestampValue", timestamp);

    // Evenements necessitant un badge
    if (type == "OUVERTURE" ||
        type == "BADGE_INCONNU" ||
        type == "BADGE_REFUSE" ||
        type == "CODE_ERRONE")
    {
        if (badge == "")
        {
            return false;
        }

        json.set("fields/badge/stringValue", badge);
    }

    if (Firebase.Firestore.createDocument(
        &fbdo,
        FIREBASE_PROJECT_ID,
        "",
        "evenements",
        "",
        json.raw(),
        ""))
    {
        Serial.println("Evenement enregistre");
        return true;
    }

    Serial.println(fbdo.errorReason());

    return false;
}

// Enregistrement d'une mesure de temperature
bool DbManager::writeMeasure(float temperature)
{
    if (!isReady())
    {
        return false;
    }

    String timestamp = getTimestamp();

    if (timestamp == "" || isnan(temperature))
    {
        return false;
    }

    FirebaseJson json;

    json.set("fields/coffre/stringValue", ID_COFFRE);
    json.set("fields/temperature/doubleValue", temperature);
    json.set("fields/horodatage/timestampValue", timestamp);

    if (Firebase.Firestore.createDocument(
        &fbdo,
        FIREBASE_PROJECT_ID,
        "",
        "mesures",
        "",
        json.raw(),
        ""))
    {
        Serial.println("Mesure enregistree");
        return true;
    }

    Serial.println(fbdo.errorReason());

    return false;
}