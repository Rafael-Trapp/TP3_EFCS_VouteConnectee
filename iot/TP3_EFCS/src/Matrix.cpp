#include "components/Matrix.h"

Matrix::Matrix(int pin)
    : matrice(8, 8, pin,
              NEO_MATRIX_TOP + NEO_MATRIX_LEFT +
              NEO_MATRIX_ROWS + NEO_MATRIX_ZIGZAG,
              NEO_GRB + NEO_KHZ800)
{
}

void Matrix::begin()
{
    matrice.begin();
    matrice.setBrightness(20);
    eteindre();
}

void Matrix::afficherRouge()
{
    matrice.fillScreen(matrice.Color(255, 0, 0));
    matrice.show();
}

void Matrix::afficherVert()
{
    matrice.fillScreen(matrice.Color(0, 255, 0));
    matrice.show();
}

void Matrix::eteindre()
{
    matrice.fillScreen(0);
    matrice.show();
}

// Demarrage des clignotements
void Matrix::clignoter(bool vert, int nombre)
{
    if (nombre <= 0)
    {
        return;
    }

    couleurVerte = vert;
    clignotementsRestants = nombre;
    clignotement = true;
    allumee = true;

    dernierChangement = millis();

    if (couleurVerte)
    {
        afficherVert();
    }
    else
    {
        afficherRouge();
    }
}

// Gestion des clignotements sans delay().
// Code genere avec l'aide de ChatGPT.
// Question explicative :
// "Comment gerer plusieurs clignotements sur une matrice
// avec millis() sans bloquer le programme ?"
void Matrix::update()
{
    if (!clignotement)
    {
        return;
    }

    if (millis() - dernierChangement >= 250)
    {
        dernierChangement = millis();

        if (allumee)
        {
            eteindre();
            allumee = false;
            clignotementsRestants--;
        }
        else
        {
            if (clignotementsRestants == 0)
            {
                clignotement = false;

                if (couleurVerte)
                {
                    afficherVert();
                }
                else
                {
                    afficherRouge();
                }

                return;
            }

            if (couleurVerte)
            {
                afficherVert();
            }
            else
            {
                afficherRouge();
            }

            allumee = true;
        }
    }
}

bool Matrix::estEnClignotement()
{
    return clignotement;
}