# TP3_EFCS_VouteConnectee

# Membres de l'équipe
- Rafael Trapp Araujo Brum
- Yann Alex Tiakoh

# Lien vers dépôt
https://github.com/Rafael-Trapp/TP3_EFCS_VouteConnectee

# Présentation du projet

Simulation d'un système d'un coffre-fort connecté, piloté par un ESP32, et une application mobile commune permet de gérer les coffres enregistrés, les codes des coffres, les badges NFC autorisés ainsi qu'un journal des 50 derniers événements (ouverture, fermeture, badge inconnu, etc...)  en lien avec les coffres. 

# IOT

Liste des broches:

- BOUTON_A 32
- BOUTON_B 33

Afficheur TM1637
- CLK 18
- DIO 19

Matrice 8x8
- PIN_MATRICE 13

Servomoteur
- PIN_SERVO 25

Lecteur NFC
- NFC_SDA 21
- NFC_SCL 22

DELs
- DEL_VERTE 26
- DEL_BLANCHE 27
- DEL_JAUNE 23

Capteurs
- PIN_DHT 4
- TYPE_DHT DHT22
- PIN_PIR 34

Detecteur de mouvement
- PIN_PIR 34

comment remplir secrets.h :

- Regarder fichier secrets.exemple.h

comment lancer l'app:

1- Ouvrir le dossier où est situé le programme dans VS Code (en ayant à la racine le dossier .pio)

2- D'abord faire Build (en haut à droite de l'écran avec des options) afin de s'assurer que le programme compile

3- Ensuite faire Upload (en haut à droite de l'écran avec des options) afin de compiler le programme et le commencer

# Mobile
- expo version SDK: 58

librairies:
- expo Checkbox
- expo-image-picker @expo/react-native-action-sheet
- firebase@latest
- @expo/vector-icons 
- @react-native-async-storage/async-storage

comment remplir .env :

- regarder fichier .env.exemple

comment lancer l'app:

1- Avoir l'application Expo Go d'installé sur le téléphone (version SDK 58) ou lancer un emulateur comme Android Studio

2- sur le terminal ustilser la commande npx expo start afin de lancer l'application

3- Avec expo go scannez le QR code apparu, avec un emulateur suivre les instructions affichés sur le terminal 