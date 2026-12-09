#include "config.h"
#include "components/Coffre.h"
#include "components/ControleurBD.h"

Coffre::Coffre()
{
}

void Coffre::confirmerNumeroEntre() {

    if(codeEntreComplet) return; 
    
    codeEntre[position] = numeroEntre;
    if (position == 3) codeEntreComplet = true;

    position++;
    if (position > 3) position = 0;
    numeroEntre = 0;
}

void Coffre::incrementerDigit() {
    numeroEntre++;
    if (numeroEntre > 9) numeroEntre = 0;
}

void Coffre::reinitialiser() {
    for (int i = 0; i < LONGUEUR_CODE; i++) {
        codeEntre[i] = 0;
    }
    codeEntreComplet = false;
    numeroEntre = 0;
    position = 0;
}

void Coffre::chercherCoffre(ControleurBD &controleurBD)
{
    Serial.println("Recherche du coffre...");

    ConfigurationCoffre configuration;

    if (!controleurBD.lireConfiguration(configuration))
    {
        Serial.println("Echec lecture Firestore");
        return;
    }

    Serial.println("Configuration recue !");

    if (configuration.code.length() != LONGUEUR_CODE)
    {
        Serial.println("Longueur du code invalide");
        return;
    }

    for (int i = 0; i < LONGUEUR_CODE; i++)
    {
        if (configuration.code[i] < '0' ||
            configuration.code[i] > '9')
        {
            Serial.println("Chiffre invalide");
            return;
        }
    }

    for (int i = 0; i < LONGUEUR_CODE; i++)
    {
        codePrincipal[i] = configuration.code[i] - '0';
    }

    tempMin = configuration.tempMin;
    tempMax = configuration.tempMax;

    coffreTrouve = true;
}

bool Coffre::codeEstComplet() {
    return codeEntreComplet;
}

bool Coffre::codeValide() {
    if (!coffreTrouve || !codeEntreComplet)
    {
        return false;
    }

    for (int i = 0; i < LONGUEUR_CODE; i++) {
        if (codeEntre[i] != codePrincipal[i]) return false;
    }
    return true;
}

bool Coffre::coffreObtenu() {
    return coffreTrouve;
}

float Coffre::getTempMin() const {
    return tempMin;
}

float Coffre::getTempMax() const {
    return tempMax;
}






