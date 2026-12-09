#include "components/Nfc.h"
#include "config.h"

Nfc::Nfc()
    : pn532_i2c(Wire), lecteur(pn532_i2c)
{
}

bool Nfc::begin()
{
    Wire.begin(NFC_SDA, NFC_SCL);
    Wire.setClock(100000);

    delay(500);

    lecteur.begin();

    delay(500);

    if (!lecteur.getFirmwareVersion())
    {
        Serial.println("PN532 introuvable");
        return false;
    }


    // https://github.com/Seeed-Studio/wiki-documents/blob/docusaurus-version/sites/en/docs/Top_Brand/Arduino/shield/NFC_Shield_V1.0.md
    // Configuration du lecteur en mode normal 
    lecteur.SAMConfig();

    initialise = true;

    Serial.println("PN532 initialise");

    return true;
}

// Lecture du badge
String Nfc::lireBadge()
{
    if (!initialise)
    {
        return "";
    }

    uint8_t uid[10];
    uint8_t longueurUid;

    // fonction déjà fournie par la bibliothèque qui permet de détecter un badge NFC et de récupérer son identifiant
    // source: https://github.com/Seeed-Studio/PN532/blob/arduino/examples/ntag21x_protect/ntag21x_protect.ino
    // https://github.com/Seeed-Studio/Seeed_Arduino_NFC/blob/master/src/PN532/PN532/PN532.cpp
    bool detecte = lecteur.readPassiveTargetID(
        PN532_MIFARE_ISO14443A,
        uid,
        &longueurUid,
        100
    );

    if (!detecte)
    {
        return "";
    }

    // Conversion de l'UID en hexadecimal
    String resultat = "";

    for (int i = 0; i < longueurUid; i++)
    {
        if (uid[i] < 16)
        {
            resultat += "0";
        }

        resultat += String(uid[i], HEX);
    }

    resultat.toUpperCase();

    return resultat;
}