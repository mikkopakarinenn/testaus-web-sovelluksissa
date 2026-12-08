/* global describe, it, beforeEach, cy */

// End-to-end -testaus, tehtävä 2: Frontend-perusteet -kurssin pizza-online-sivu.
//
// Hinnoittelu sivun koodin mukaan:
//   koko: Pieni 8, Normaali 10, Suuri 12, Mega 14
//   pohja: Normaali +0, Ruis +1, Gluteeniton +2
//   täytteet: ensimmäinen kuuluu hintaan, jokainen lisätäyte +0.50
// "Maksa tilaus" aktivoituu, kun nimi, puhelin ja sähköposti (sisältää @)
// on annettu ja vähintään yksi täyte on valittu.

const PIZZA_URL = 'https://tiko.jamk.fi/~imjar/fronttiper/esimteht/pizza_anim/';

/** "Maksa tilaus" -napin yläpuolella oleva hinta-elementti. */
function hinta() {
  return cy.get('label[for="maksa"]').prev('p');
}

/** "Maksa tilaus" -nappi lomakkeella (modaalin Maksa-napilla on sama id). */
function maksaTilaus() {
  return cy.contains('button#maksa', 'Maksa tilaus');
}

/** Täyttää yhteystiedot ja tarkistaa, että ne ovat kentissä oikein. */
function taytaYhteystiedot() {
  cy.get('#nimi').type('Matti Meikäläinen').should('have.value', 'Matti Meikäläinen');
  cy.get('#puhelin').type('040 123 4567').should('have.value', '040 123 4567');
  cy.get('#sposti').type('matti@example.com').should('have.value', 'matti@example.com');
}

describe('Pizza-online', () => {
  beforeEach(() => {
    cy.visit(PIZZA_URL);
    cy.contains('h1', 'PIZZA-ONLINE').should('be.visible');
  });

  it('should show the correct total after filling in the order', () => {
    // 2.–4. Nimi, puhelin ja sähköposti
    taytaYhteystiedot();

    // 5. Koko: Suuri (12 e)
    cy.get('#koko').select('Suuri');
    cy.get('#koko option:checked').should('have.text', 'Suuri');

    // 6. Pohja: Gluteeniton (+2 e)
    cy.get('#Gluteeniton').check().should('be.checked');
    cy.get('#Normaali').should('not.be.checked');

    // 7. Täytteet: Kinkku, Ananas ja Oliivi (2 lisätäytettä = +1 e)
    cy.get('#Kinkku').check().should('be.checked');
    cy.get('#Ananas').check().should('be.checked');
    cy.get('#Oliivi').check().should('be.checked');
    cy.contains('.info', 'Vain yksi täyte kuuluu hintaan').should('be.visible');

    // 8. Loppusumma: 12 + 2 + 2 * 0.50 = 15.00 e
    hinta().should('have.text', 'Hinta: 15.00 e');
    maksaTilaus().should('be.enabled');
  });

  it('should show the default price of 10.00 e and a disabled pay button', () => {
    cy.get('#koko option:checked').should('have.text', 'Normaali');
    cy.get('#Normaali').should('be.checked');
    hinta().should('have.text', 'Hinta: 10.00 e');
    maksaTilaus().should('be.disabled');
  });

  // Hinta eri yhdistelmillä
  const yhdistelmat = [
    { koko: 'Pieni', pohja: 'Normaali', taytteet: ['Kinkku'], summa: '8.00' },
    { koko: 'Normaali', pohja: 'Ruis', taytteet: ['Salami', 'Kebab'], summa: '11.50' },
    { koko: 'Mega', pohja: 'Ruis', taytteet: ['Tonnikala', 'Tomaatti', 'Sipuli', 'Paprika'], summa: '16.50' },
  ];

  yhdistelmat.forEach(({ koko, pohja, taytteet, summa }) => {
    it(`should cost ${summa} e: ${koko}, ${pohja}, ${taytteet.join(', ')}`, () => {
      cy.get('#koko').select(koko);
      cy.get(`#${pohja}`).check();
      taytteet.forEach((t) => cy.get(`#${t}`).check());

      hinta().should('have.text', `Hinta: ${summa} e`);
    });
  });

  it('should update the price when a topping is removed', () => {
    cy.get('#Kinkku').check();
    cy.get('#Salami').check();
    hinta().should('have.text', 'Hinta: 10.50 e');

    cy.get('#Salami').uncheck();
    hinta().should('have.text', 'Hinta: 10.00 e');
    cy.get('.info').should('not.exist');
  });

  it('should enable the pay button only when all required data is given', () => {
    cy.get('#Kinkku').check();
    maksaTilaus().should('be.disabled');

    cy.get('#nimi').type('Matti');
    cy.get('#puhelin').type('0401234567');
    cy.get('#sposti').type('matti.example.com');
    maksaTilaus().should('be.disabled'); // sähköpostista puuttuu @

    cy.get('#sposti').clear().type('matti@example.com');
    maksaTilaus().should('be.enabled');

    cy.get('#Kinkku').uncheck();
    maksaTilaus().should('be.disabled'); // ei yhtään täytettä
  });

  it('should show the order summary with the same total in the payment window', () => {
    taytaYhteystiedot();
    cy.get('#koko').select('Suuri');
    cy.get('#Ruis').check();
    cy.get('#Kinkku').check();
    cy.get('#Ananas').check();
    hinta().should('have.text', 'Hinta: 13.50 e');

    maksaTilaus().click();

    cy.get('.modal').should('be.visible').within(() => {
      cy.contains('h1', 'Maksa tilaus');
      cy.contains('p', 'Tilaaja: Matti Meikäläinen');
      cy.contains('p', 'Koko: Suuri');
      cy.contains('p', 'Pohja: Ruis');
      cy.contains('p', 'Kinkku,Ananas');
      cy.contains('p', 'Hinta: 13.50 e');
      cy.get('#peruuta').click();
    });
    cy.get('.modal').should('not.exist');
  });
});
