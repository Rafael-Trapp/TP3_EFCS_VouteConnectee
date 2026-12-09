#include "components/ControleurBD.h"
#include "secrets.h"
#include "addons/TokenHelper.h"
#include <WiFi.h>
#include <math.h>

ControleurBD::ControleurBD()
{
}

// Initialisation Firebase
bool ControleurBD::initialiser()
{
    if (initialise)
    {
        return true;
    }

    if (WiFi.status() != WL_CONNECTED)
    {
        return false;
    }

    // Synchronisation NTP - fuseau horaire Quebec
    configTzTime(
        "EST5EDT,M3.2.0,M11.1.0",
        "pool.ntp.org"
    );

    config.api_key = FIREBASE_API_KEY;
    config.token_status_callback = tokenStatusCallback;

    if (Firebase.signUp(&config, &auth, "", ""))
    {
        Serial.println("Connexion Firebase OK");
    }
    else
    {
        Serial.println(config.signer.signupError.message.c_str());
        return false;
    }

    Firebase.begin(&config, &auth);
    Firebase.reconnectWiFi(true);

    initialise = true;

    return true;
}

// Verification de Firebase
bool ControleurBD::estPret()
{
    return initialise && Firebase.ready();
}

// Recuperation de la date et de l'heure
String ControleurBD::obtenirHorodatage()
{
    time_t maintenant = time(nullptr);

    if (maintenant < 1700000000)
    {
        return "";
    }

    struct tm utc;
    gmtime_r(&maintenant, &utc);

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
bool ControleurBD::lireConfiguration(ConfigurationCoffre &coffre)
{
    if (!estPret())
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

    FirebaseJson json;
    FirebaseJsonData data;

    json.setJsonData(fbdo.payload());

    ConfigurationCoffre resultat;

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

    coffre = resultat;

    return true;
}

// Lecture et validation du badge
ResultatBadge ControleurBD::lireBadge(String uid)
{
    if (!estPret())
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
            return INCONNU;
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
        return REFUSE;
    }

    // Recuperation des coffres autorises
    json.get(data, "fields/coffres/arrayValue/values");

    if (!data.success)
    {
        return REFUSE;
    }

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
            return AUTORISE;
        }
    }

    return REFUSE;
}

// Enregistrement d'un evenement
bool ControleurBD::ecrireEvenement(
    Evenement evenement,
    String badge)
{
    if (!estPret())
    {
        return false;
    }

    String timestamp = obtenirHorodatage();

    if (timestamp == "")
    {
        return false;
    }

    FirebaseJson contenu;

    contenu.set("fields/type/stringValue", toString(evenement));
    contenu.set("fields/coffre/stringValue", ID_COFFRE);
    contenu.set("fields/horodatage/timestampValue", timestamp);

    // Evenements necessitant un badge
    if (evenement == OUVERTURE ||
        evenement == BADGE_INCONNU ||
        evenement == BADGE_REFUSE ||
        evenement == CODE_ERRONE)
    {
        if (badge == "")
        {
            return false;
        }

        contenu.set("fields/badge/stringValue", badge);
    }

    if (Firebase.Firestore.createDocument(
        &fbdo,
        FIREBASE_PROJECT_ID,
        "",
        "evenements",
        "",
        contenu.raw(),
        ""))
    {
        Serial.println("Evenement enregistre");
        return true;
    }

    Serial.println(fbdo.errorReason());

    return false;
}

// Enregistrement d'une temperature
bool ControleurBD::ecrireTemperature(float temperature)
{
    if (!estPret())
    {
        return false;
    }

    String timestamp = obtenirHorodatage();

    if (timestamp == "" || isnan(temperature))
    {
        return false;
    }

    FirebaseJson contenu;

    contenu.set("fields/coffre/stringValue", ID_COFFRE);
    contenu.set("fields/temperature/doubleValue", temperature);
    contenu.set("fields/horodatage/timestampValue", timestamp);

    if (Firebase.Firestore.createDocument(
        &fbdo,
        FIREBASE_PROJECT_ID,
        "",
        "mesures",
        "",
        contenu.raw(),
        ""))
    {
        Serial.println("Temperature enregistree");
        return true;
    }

    Serial.println(fbdo.errorReason());

    return false;
}

// Conversion de l'enum en texte
const char* ControleurBD::toString(Evenement evenement)
{
    switch (evenement)
    {
        case OUVERTURE:
            return "OUVERTURE";

        case FERMETURE:
            return "FERMETURE";

        case BADGE_INCONNU:
            return "BADGE_INCONNU";

        case BADGE_REFUSE:
            return "BADGE_REFUSE";

        case CODE_ERRONE:
            return "CODE_ERRONE";

        case TEMP_ALERTE:
            return "TEMP_ALERTE";

        case MOUVEMENT:
            return "MOUVEMENT";
    }

    return "INCONNU";
}