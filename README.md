# Testaus web-sovelluksissa: yksikkötestaus

Ravintola-tehtävät 1 ja 2 sekä tehtävän 4 testaus-todo-sovelluksen testit. Yksikkötestit on tehty Vitestillä ja E2E-testit Cypressillä.

## Ajaminen

```
npm install
npm test
```

Tehtävän 4 E2E-testit (Cypress). Komento käynnistää sovelluksen osoitteeseen http://localhost:5173, ajaa testit ja sammuttaa palvelimen:

```
npm run test:e2e
```

Tehtävän 7 testit (`wikipedia.cy.js` ja `pizza.cy.js`) käyttävät oikeita sivustoja, joten ne vaativat verkkoyhteyden. Yksittäisen testitiedoston voi ajaa esim. komennolla `npx cypress run --spec cypress/e2e/pizza.cy.js` (sovellus pitää olla käynnissä `npm start`, koska `baseUrl` on asetettu).

Testit voi ajaa myös Cypressin omassa ikkunassa: käynnistä sovellus komennolla `npm start` ja aja toisessa terminaalissa `npm run cy:open`.

## Tiedostot

- `tehtava1/ravintola.js`: tehtävän 1 ohjelmakoodi
- `tehtava2/ravintola.js`: tehtävän 2 päivitetty ohjelmakoodi omilla muutoksilla
- `tests/ravintola.test.js`: tehtävän 1 testit (1.1-1.3)
- `tests/ravintola_updated.test.js`: tehtävän 2 testit (testitapaukset 1-3)
- `tehtava4/T4_Todo_testaus.pdf` ja `.docx`: tehtävän 4 testaussuunnitelma
- `tehtava4/`: testaus-todo-sovellus (`server.js` ja `public/`), kopio repositoriosta hsateila/testaus-todo
- `tests/taskStore.test.js`: tehtävän 4 yksikkötestit testaussuunnitelman mukaan (YT-01–YT-09)
- `cypress/e2e/todo.cy.js`: tehtävän 4 E2E-testit testaussuunnitelman mukaan (E2E-01–E2E-11)
- `cypress/e2e/wikipedia.cy.js`: tehtävän 7 E2E-tehtävä 1 (Jamk-haku Wikipediassa ja kielen vaihto englanniksi)
- `cypress/e2e/pizza.cy.js`: tehtävän 7 E2E-tehtävä 2 (pizza-online: yhteystiedot, koko, pohja, täytteet ja loppusumma sekä muutama lisätesti)
- `cypress.config.js`: Cypressin asetukset

## Vapaaehtoinen extra: mitä muuta koodissa pitäisi muuttaa?

- Varattuja paikkoja ei vapauteta koskaan. Tarvittaisiin esim. funktio, joka vapauttaa paikat ruokailun jälkeen.
- `tarkistaPaikkojenMaara` vertaa asiakasmäärää vain kaikkien paikkojen määrään, ei vapaisiin paikkoihin. Liian iso ryhmä palauttaa undefined, mutta jos ravintola on täynnä, tulee virhe. Näiden pitäisi toimia samalla tavalla.
- `typeof === 'number'` päästää läpi myös NaN:n ja desimaaliluvut, esim. 2.5 asiakasta.
- Desimaalihinnoissa summaan voi tulla pyöristysvirheitä. Hinnat voisi pitää sentteinä.
- Tiedostosta viedään vain yksi valmis ravintola-olio, joten testit muuttavat samaa tilaa. Konstruktorin vienti helpottaisi testaamista.
- Alkuperäisessä tiedostossa ääkköset olivat rikki (esim. `LeipÃ¤`), korjasin ne.

## Tekoälyn käyttö

Tehtävien tekemisessä on käytetty apuna tekoälyä. Sen avulla on tehty Vitest-ympäristön asennus sekä osa ohjelmakoodin muutoksista ja testeistä. Olen käynyt koodin läpi ja ajanut testit itse.
