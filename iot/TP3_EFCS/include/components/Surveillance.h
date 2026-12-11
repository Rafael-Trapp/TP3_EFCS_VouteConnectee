#pragma once

#include <Arduino.h>
#include "components/Temperature.h"
#include "components/ControleurBD.h"
#include "components/Coffre.h"
#include "components/Pir.h"
#include "components/Led.h"

class Surveillance
{
public:
    Surveillance(ControleTemperature &temperature,
                ControleurBD &controleurBD,
                Coffre &coffre,
                Pir &pir,
                Led &delBlanche);

    void update(Etat etatActuel);

private:
    ControleTemperature &temperature;
    ControleurBD &controleurBD;
    Coffre &coffre;

    unsigned long derniereVerification = 0;

    void surveillerTemperature();

    Pir &pir;
    Led &delBlanche;

    bool clignotementMouvement = false;
    bool delAllumee = false;
    bool mouvementPrecedent = false;

    int nombreClignotements = 0;

    unsigned long dernierClignotement = 0;

    void surveillerMouvement(Etat etatActuel);

    bool alerteTemperature = false;
    bool delTemperatureAllumee = false;

    unsigned long dernierClignotementTemperature = 0;

    void surveillerAlerteTemperature(float temp);
    void clignoterAlerteTemperature(Etat etatActuel);
};