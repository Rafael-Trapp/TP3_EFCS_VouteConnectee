#include "ControleurBD.h"
#include "secrets.h"
#include "addons/TokenHelper.h"
#include "WiFi.h"

ControleurBD::ControleurBD() {}

void ControleurBD::initialiser() {

    //time zone québec
    //I.A: how to get Quebec timezone
    configTzTime("EST5EDT,M3.2.0,M11.1.0", "pool.ntp.org");

    config.api_key = FIREBASE_API_KEY;
    config.token_status_callback = tokenStatusCallback;
    auth.user.email = "";
    auth.user.password = "";

    if (Firebase.signUp(&config, &auth, "", "")) {
        Serial.println("Connexion Firebase OK");
    } else {
        Serial.printf("Erreur Firebase: %s\n",
        config.signer.signupError.message.c_str());
    }

    Firebase.begin(&config, &auth);
    Firebase.reconnectWiFi(true);
}

//Aidé par I.A pour le Timestamp
// Prompt: How to get a timestamp value using this Firestore with Esp32
void ControleurBD::ecrireEvenement(Evenement evenement, string coffreId, string badge) {
    time_t maintenant = time(nullptr);
    if (maintenant < 1700000000) {   
        Serial.println("Heure NTP non synchronisée");
        return;
    }

    struct tm utc;
    gmtime_r(&maintenant, &utc); 
    char timestamp[25];
    strftime(timestamp, sizeof(timestamp), "%Y-%m-%dT%H:%M:%SZ", &utc);

    // Save to Firestore
    FirebaseJson content;
    content.set("fields/type/stringValue", toString(type));
    content.set("fields/coffre/stringValue", coffreId);
    content.set("fields/badge/stringValue", badge);
    content.set("fields/horodatage/timestampValue", timestamp);
    Firebase.Firestore.createDocument(&fbdo, FIREBASE_PROJECT_ID, "", "evenements", content.raw());
}

void ControleurBD::ecrireTemperature(float temp const, string coffreId) {
    time_t maintenant = time(nullptr);
    if (maintenant < 1700000000) {   
        Serial.println("Heure NTP non synchronisée");
        return;
    }

    struct tm utc;
    gmtime_r(&maintenant, &utc); 
    char timestamp[25];
    strftime(timestamp, sizeof(timestamp), "%Y-%m-%dT%H:%M:%SZ", &utc);

    FirebaseJson content;
    content.set("fields/coffre/stringValue", coffreId);
    content.set("fields/temperature/number", temp);
    content.set("fields/horodatage/timestampValue", timestamp);
    Firebase.Firestore.createDocument(&fbdo, FIREBASE_PROJECT_ID, "", "mesures", content.raw());
}

const char* ControleurBD::toString(Evenement evenement) {
    switch (evenement) {
            case OUVERTURE:            return "OUVERTURE";
            case FERMETURE:            return "FERMETURE";
            case BADGE_INCONNU:        return "BADGE_INCONNU";
            case BADGE_REFUSE:         return "BADGE_REFUSE";
            case CODE_ERRONE:          return "CODE_ERRONE";
            case TEMP_ALERTE:          return "TEMP_ALERTE";
            case MOUVEMENT:            return "MOUVEMENT";
       }
    return "INCONNU";
}