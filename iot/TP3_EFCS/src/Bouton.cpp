#include "./components/Bouton.h"
#include "settings.h"
 
/*Bouton::Bouton(int pinBouton)
    : pin(pinBouton), delaiDebounceMs(DEBOUNCE_MS) {}
 
void Bouton::initialiser() {
    pinMode(pin, INPUT_PULLUP);
}
 
//aidé par l'ia pour gérer l'état du boutton lors des changement d'état de la machine à état
//prompt: I have some problems with the buttons when switching states where they cause some bugs like eraly presses
void Bouton::update() {
    bool etatActuel = (digitalRead(broche) == LOW);
    unsigned long maintenant = millis();
 
    // Changement brut détecté : rebond possible, on repart le délai
    if (etatActuel != dernierEtat) {
        dernierEtat = etatActuel;
        dernierChangementMs = maintenant;
    }
 
    // L'état est stable depuis assez longtemps et différent de l'état validé
    if ((maintenant - dernierChangementMs) >= delaiDebounceMs && etatActuel != etatDebounce) {
        etatDebounce = etatActuel;
        if (etatDebounce) {
            evenementAppui = true;
        }
    }
}
 
void Bouton::reinitialiser() {
    evenementAppui = false;
}
 
bool Bouton::aEteAppuye() {
    bool evenement = evenementAppui;
    evenementAppui = false;
    return evenement;
}
    */