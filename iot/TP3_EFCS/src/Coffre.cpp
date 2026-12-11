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

bool Coffre::chercherCoffre(ControleurBD &controleurBD)
{
    ConfigurationCoffre configuration;

    if (!controleurBD.lireConfiguration(configuration))
    {
        return false;
    }

    if (configuration.code.length() != LONGUEUR_CODE)
    {
        return false;
    }

    for (int i = 0; i < LONGUEUR_CODE; i++)
    {
        if (configuration.code[i] < '0' ||
            configuration.code[i] > '9')
        {
            Serial.println("Chiffre invalide");
            return false;
        }
    }

    for (int i = 0; i < LONGUEUR_CODE; i++)
    {
        codePrincipal[i] = configuration.code[i] - '0';
    }

    tempMin = configuration.tempMin;
    tempMax = configuration.tempMax;

    coffreTrouve = true;

    return true;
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

// Affichage du code en cours de saisie
void Coffre::afficherSaisie(Afficheur &afficheur)
{
    afficheur.afficherCode(codeEntre, position, numeroEntre);
}