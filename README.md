# REST-webbtjänst med backendramverk- Laboration 2.2 - Fullstacks-utveckling med ramverk - Mittuniversitetet

##  Syfte

Detta är en uppgift för att skapa en REST-webbtjänst genom att testa ett valfritt backend-ramverk. Hapi har använts som ramverk samt validering med joi. Data lagras i en MongoDB-databas som hostas via molntjänsten MongoDB Atlas. Den collection som databasen innehåller heter trips och innehåller data för resor. 



##  Installation

1. Klona repositoryt

2. Gå in i projektmappen

3. Installera npm-paket:
npm install

6. Starta servern:
npm run start

## Användning

|Metod | Ändpunkt        |           Beskrivning                                                                        |
-------|-----------------|----------------------------------------------------------------------------------------------|
GET    | /trips    | Hämtar alla resor                              |
GET    | /trips/{id}    | Hämtar resa med visst id |
POST   | /trips    | Lägger till ny resa Body: { country(string), city(string), countrycode(int), visited(bool) }   |
DELETE   |  /trips/{id}  |  Tar bort resa med specifikt id |
 PUT    | /trips/{id} | Uppdaterar resa med specifikt id - Body: { country(string), city(string), countrycode(int), visited(bool) } |






#### 🌟 Länk till live-version av API:et:
länk https://lab2-2fullstack.onrender.com/

