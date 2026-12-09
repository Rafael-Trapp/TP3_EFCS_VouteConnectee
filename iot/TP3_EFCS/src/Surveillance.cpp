#include "components/Surveillance.h"


Surveillance::Surveillance(
    ControleTemperature &temperature,
    ControleurBD &controleurBD,
    Coffre &coffre,
    Pir &pir,
    Led &delBlanche)
    : temperature(temperature),
      controleurBD(controleurBD),
      coffre(coffre),
      pir(pir),
      delBlanche(delBlanche)
{
}

void Surveillance::update(Etat etatActuel)
{
    surveillerMouvement(etatActuel);

    if (millis() - derniereVerification >= 60000)
    {
        derniereVerification = millis();

        coffre.chercherCoffre(controleurBD);

        surveillerTemperature();
    }
}

void Surveillance::surveillerTemperature()
{
    unsigned long ancienneMesure =
        temperature.getDerniereMesure();

    temperature.mesurerTemperature();

    if (temperature.getDerniereMesure() == ancienneMesure)
    {
        Serial.println("Erreur mesure temperature");
        return;
    }

    float temp = temperature.getTemperature();

    Serial.print("Temperature : ");
    Serial.println(temp);

    if (coffre.coffreObtenu() && controleurBD.estPret())
    {
        controleurBD.ecrireTemperature(temp);
    }
}

void Surveillance::surveillerMouvement(Etat etatActuel)
{
    // Surveillance uniquement si le coffre est ferme
    if (etatActuel != FERME)
    {
        if (clignotementMouvement)
        {
            delBlanche.eteindre();
        }

        clignotementMouvement = false;
        mouvementPrecedent = false;
        return;
    }

    bool mouvement = pir.mouvementDetecte();

    // Detection d'un nouveau mouvement
    if (mouvement && !mouvementPrecedent &&
        !clignotementMouvement)
    {
        Serial.println("Mouvement detecte !");

        clignotementMouvement = true;
        nombreClignotements = 0;
        dernierClignotement = millis();

        delBlanche.eteindre();
        delAllumee = false;

        controleurBD.ecrireEvenement(MOUVEMENT); 
        
    }

    mouvementPrecedent = mouvement;

    // Gestion des clignotements
    if (clignotementMouvement)
    {
        if (millis() - dernierClignotement >= 250)
        {
            dernierClignotement = millis();

            if (delAllumee)
            {
                delBlanche.eteindre();
                delAllumee = false;

                nombreClignotements++;
            }
            else
            {
                delBlanche.allumer();
                delAllumee = true;
            }

            if (nombreClignotements >= 10)
            {
                clignotementMouvement = false;
                delBlanche.allumer();

                Serial.println("Fin alerte mouvement");
            }
        }
    }
}