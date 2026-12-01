# Testaus web-sovelluksissa: yksikkötestaus

Ravintola-tehtävät 1 ja 2 sekä tehtävän 4 testaus-todo-yksikkötestit, testit tehty Vitestillä.

## Ajaminen

```
npm install
npm test
```

## Tiedostot

- `tehtava1/ravintola.js`: tehtävän 1 ohjelmakoodi
- `tehtava2/ravintola.js`: tehtävän 2 päivitetty ohjelmakoodi omilla muutoksilla
- `tests/ravintola.test.js`: tehtävän 1 testit (1.1-1.3)
- `tests/ravintola_updated.test.js`: tehtävän 2 testit (testitapaukset 1-3)
- `tehtava4/taskStore.js`: testaus-todo-sovelluksen tehtävälogiikka (kopio repositoriosta hsateila/testaus-todo)
- `tests/taskStore.test.js`: tehtävän 4 yksikkötestit testaussuunnitelman mukaan (YT-01–YT-09)

## Vapaaehtoinen extra: mitä muuta koodissa pitäisi muuttaa?

- Varattuja paikkoja ei vapauteta koskaan. Tarvittaisiin esim. funktio, joka vapauttaa paikat ruokailun jälkeen.
- `tarkistaPaikkojenMaara` vertaa asiakasmäärää vain kaikkien paikkojen määrään, ei vapaisiin paikkoihin. Liian iso ryhmä palauttaa undefined, mutta jos ravintola on täynnä, tulee virhe. Näiden pitäisi toimia samalla tavalla.
- `typeof === 'number'` päästää läpi myös NaN:n ja desimaaliluvut, esim. 2.5 asiakasta.
- Desimaalihinnoissa summaan voi tulla pyöristysvirheitä. Hinnat voisi pitää sentteinä.
- Tiedostosta viedään vain yksi valmis ravintola-olio, joten testit muuttavat samaa tilaa. Konstruktorin vienti helpottaisi testaamista.
- Alkuperäisessä tiedostossa ääkköset olivat rikki (esim. `LeipÃ¤`), korjasin ne.

## Tekoälyn käyttö

Tehtävien tekemisessä on käytetty apuna tekoälyä (Claude). Sen avulla on tehty Vitest-ympäristön asennus sekä osa ohjelmakoodin muutoksista ja testeistä. Olen käynyt koodin läpi ja ajanut testit itse.
