/* global describe, it, beforeEach, cy, Cypress */

// End-to-end -testaus, tehtävä 1: Jamk-haku suomenkielisessä Wikipediassa
// ja siirtyminen englanninkieliselle sivulle.

describe('Wikipedia: Jamk', () => {
  beforeEach(() => {
    // Wikipedian omat skriptit voivat heittää virheitä, jotka eivät liity testiin
    Cypress.on('uncaught:exception', () => false);
    // Leveä näkymä, jotta Wikipedian hakukenttä näkyy eikä ole piilossa hakuikonin takana
    cy.viewport(1600, 900);
  });

  it('should find Jamk, show Kampukset and switch to the English page', () => {
    // 1. Suomenkielisen Wikipedian pääsivu
    cy.visit('https://fi.wikipedia.org/wiki/Wikipedia:Etusivu');

    // 2. Kirjoitetaan hakukenttään "Jamk" ja haetaan
    cy.get('#searchInput').should('be.visible').type('Jamk{enter}');

    // 3. Ollaan oikealla sivulla (ääkköset ovat url:ssa koodattuina)
    cy.url().should('include', 'Jyv%C3%A4skyl%C3%A4n_ammattikorkeakoulu');
    cy.get('#firstHeading').should('have.text', 'Jyväskylän ammattikorkeakoulu');

    // 4. Rullataan kohtaan "Kampukset"
    cy.get('#Kampukset').scrollIntoView();

    // 5. "Kampukset" on näkyvillä
    cy.get('#Kampukset').should('be.visible').and('have.text', 'Kampukset');

    // 6. Odotetaan 5 sekuntia
    cy.wait(5000);

    // 7. Vaihdetaan kieli englanniksi kielivalikosta
    cy.get('#p-lang-btn-checkbox').click({ force: true });
    cy.get('a.interlanguage-link-target[hreflang="en"]')
      .should('have.attr', 'href', 'https://en.wikipedia.org/wiki/JAMK_University_of_Applied_Sciences')
      .click({ force: true });

    // 8. Uusi sivu on oikea (eri origin, joten tarkistukset cy.originin sisällä)
    cy.origin('https://en.wikipedia.org', () => {
      cy.url().should('eq', 'https://en.wikipedia.org/wiki/JAMK_University_of_Applied_Sciences');
      cy.get('#firstHeading').should('contain', 'JAMK University of Applied Sciences');
      cy.get('html').should('have.attr', 'lang', 'en');
    });
  });
});
