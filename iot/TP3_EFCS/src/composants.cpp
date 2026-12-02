#include <Arduino.h>
#include <Wire.h>
#include <TM1637Display.h>
#include <Adafruit_NeoMatrix.h>
#include <ESP32Servo.h>
#include <PN532_I2C.h>
#include <PN532.h>
#include <DHT.h>
#include "config.h"
#include "composants.h"
#include <DHT.h>
// ========================================
// DECLARATION DES COMPOSANTS
// ========================================

Servo servo;

TM1637Display afficheur(CLK, DIO);

Adafruit_NeoMatrix matrice(
    8, 8, PIN_MATRICE,
    NEO_MATRIX_TOP + NEO_MATRIX_LEFT +
    NEO_MATRIX_ROWS + NEO_MATRIX_ZIGZAG,
    NEO_GRB + NEO_KHZ800
);

PN532_I2C pn532_i2c(Wire);
PN532 nfc(pn532_i2c);

bool nfcDisponible = false;

DHT dht(PIN_DHT, DHT22);
// ========================================
// INITIALISATION DES COMPOSANTS
// ========================================

void initialiserComposants()
{
    // Boutons
    pinMode(BOUTON_A, INPUT_PULLUP);
    pinMode(BOUTON_B, INPUT_PULLUP);

    // DELs
    pinMode(DEL_VERTE, OUTPUT);
    // pinMode(DEL_BLANCHE, OUTPUT);
    // pinMode(DEL_JAUNE, OUTPUT);

    digitalWrite(DEL_VERTE, HIGH);
    digitalWrite(DEL_BLANCHE, LOW);
    digitalWrite(DEL_JAUNE, LOW);

    // Servomoteur
    servo.attach(PIN_SERVO);
    servo.write(0);

    // Afficheur TM1637
    afficheur.setBrightness(3);
    afficheur.clear();

    // Matrice 8x8
    matrice.begin();
    matrice.setBrightness(20);
    matrice.clear();
    matrice.show();

    // Lecteur NFC
    Wire.begin(NFC_SDA, NFC_SCL);
    Wire.setClock(100000);

    delay(500);

    nfc.begin();

    delay(500);

    uint32_t version = nfc.getFirmwareVersion();

    if (version != 0)
    {
        nfc.SAMConfig();
        nfcDisponible = true;

        Serial.println("PN532 detecte !");
    }
    else
    {
        nfcDisponible = false;
        Serial.println("PN532 introuvable");
    }

    // Capteur de temperature
    dht.begin();

    // Detecteur de mouvement
    pinMode(PIN_PIR, INPUT);
}

// ========================================
// GESTION DES DELs
// ========================================

// void afficherEtatCoffre(bool ouvert)
// {
//     if (ouvert)
//     {
//         digitalWrite(DEL_VERTE, HIGH);
//         digitalWrite(DEL_BLANCHE, LOW);
//     }
//     else
//     {
//         digitalWrite(DEL_VERTE, LOW);
//         digitalWrite(DEL_BLANCHE, HIGH);
//     }
// }

// void afficherJumelage(bool jumele)
// {
//     if (jumele)
//     {
//         digitalWrite(DEL_JAUNE, HIGH);
//     }
//     else
//     {
//         digitalWrite(DEL_JAUNE, LOW);
//     }
// }

// ========================================
// GESTION DU SERVOMOTEUR
// ========================================

void positionnerServo(bool ouvert)
{
    if (ouvert)
    {
        servo.write(0);
    }
    else
    {
        servo.write(180);
    }
}

// ========================================
// GESTION DE L'AFFICHEUR
// ========================================

void afficherNombre(int nombre)
{
    afficheur.showNumberDec(nombre, true);
}

void viderAfficheur()
{
    afficheur.clear();
}

void afficherTirets()
{
    uint8_t tirets[] = {
        SEG_G, SEG_G, SEG_G, SEG_G
    };

    afficheur.setSegments(tirets);
}

// ========================================
// GESTION DE LA MATRICE
// ========================================

void afficherMatriceRouge()
{
    matrice.fillScreen(matrice.Color(255, 0, 0));
    matrice.show();
}

void afficherMatriceVerte()
{
    matrice.fillScreen(matrice.Color(0, 255, 0));
    matrice.show();
}

void eteindreMatrice()
{
    matrice.clear();
    matrice.show();
}

// ========================================
// GESTION DU LECTEUR NFC
// ========================================

String lireBadge()
{
    if (!nfcDisponible)
    {
        return "";
    }

    uint8_t uid[7];
    uint8_t longueur = 0;

    bool badgeDetecte = nfc.readPassiveTargetID(
        PN532_MIFARE_ISO14443A,
        uid,
        &longueur,
        100
    );

    if (badgeDetecte)
    {
        String badge = "";

        for (int i = 0; i < longueur; i++)
        {
            if (uid[i] < 16)
            {
                badge += "0";
            }

            badge += String(uid[i], HEX);
        }

        badge.toUpperCase();

        return badge;
    }

    return "";
}


// ========================================
// GESTION DU CAPTEUR DE TEMPERATURE
// ========================================
float lireTemperature()
{
    return dht.readTemperature();
}

// ========================================
// GESTION DU DETECTEUR DE MOUVEMENT
// ========================================
bool mouvementDetecte()
{
    return digitalRead(PIN_PIR) == HIGH;
}