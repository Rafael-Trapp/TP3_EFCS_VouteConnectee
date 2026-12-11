#pragma once
#include <config.h>
#include "components/ControleurBD.h"
#include "components/Afficheur.h"

class Coffre
{
    public:
        Coffre();
        bool codeValide();
        bool codeEstComplet();
        void confirmerNumeroEntre();
        void incrementerDigit();
        void reinitialiser();
        bool coffreObtenu();
        bool chercherCoffre(ControleurBD &controleurBD);
        float getTempMin() const;
        float getTempMax() const;

        void afficherSaisie(Afficheur &afficheur);

    private:
        int codePrincipal[LONGUEUR_CODE] = {0};
        int codeEntre[LONGUEUR_CODE] = {0};

        int numeroEntre = 0;
        int position = 0;

        bool coffreTrouve = false;
        bool codeEntreComplet = false;

        float tempMin = 0.0f;
        float tempMax = 0.0f;
};