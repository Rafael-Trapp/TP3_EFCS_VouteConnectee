#pragma once
#include <Arduino.h>
 
class Bouton {
public:
    Bouton(int pinBouton);
    void initialiser();
    void update();        
    void reinitialiser();    
    bool aEteAppuye();      
 
private:
    int pin;
    unsigned long delaiDebounceMs;
 
    bool dernierEtat = false;
    bool etatDebounce = false;
    unsigned long dernierChangementMs = 0;
 
    bool evenementAppui = false;
};