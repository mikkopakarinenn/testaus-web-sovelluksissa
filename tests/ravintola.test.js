import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import ravintola from '../tehtava1/ravintola.js';

// Piilotetaan ohjelman konsolitulosteet testiajosta
beforeEach(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe('Tehtävä 1.1: laskeLasku', () => {
  it('palauttaa pelkän pääruoan hinnan, kun muuta ei tilata', () => {
    // Act
    const tulos = ravintola.laskeLasku(false, false, false);
    // Assert
    expect(tulos).toBe(6);
  });

  it('laskee kaikki osat yhteen', () => {
    expect(ravintola.laskeLasku(true, true, true)).toBe(6 + 4 + 4 + 3);
  });

  it.each([
    [true, false, false, 10],
    [false, true, false, 10],
    [false, false, true, 9],
    [true, false, true, 13],
  ])('laskeLasku(%s, %s, %s) palauttaa %i', (alku, jalki, juoma, odotettu) => {
    expect(ravintola.laskeLasku(alku, jalki, juoma)).toBe(odotettu);
  });

  it('heittää TypeErrorin, jos parametrit eivät ole boolean-arvoja', () => {
    expect(() => ravintola.laskeLasku(1, true, false)).toThrowError(TypeError);
    expect(() => ravintola.laskeLasku('true', true, false)).toThrowError(TypeError);
    expect(() => ravintola.laskeLasku()).toThrowError(TypeError);
  });
});

describe('Tehtävä 1.2: palautaTaulukonSatunnainenArvo', () => {
  it('palauttaa arvon, joka löytyy paaruoat-taulukosta', () => {
    const tulos = ravintola.palautaTaulukonSatunnainenArvo(ravintola.paaruoat);
    expect(ravintola.paaruoat).toContain(tulos);
  });

  it.each(['alkuruoat', 'paaruoat', 'jalkiruoat', 'juomat'])(
    'palauttaa aina arvon taulukosta %s (100 toistoa)',
    (nimi) => {
      const taulukko = ravintola[nimi];
      for (let i = 0; i < 100; i++) {
        expect(taulukko).toContain(ravintola.palautaTaulukonSatunnainenArvo(taulukko));
      }
    }
  );
});

describe('Tehtävä 1.3: syoRavintolassa', () => {
  it('palauttaa taulukon, jossa on yksi tilaus per asiakas', () => {
    const tulos = ravintola.syoRavintolassa(3);
    expect(Array.isArray(tulos)).toBe(true);
    expect(tulos).toHaveLength(3);
  });

  it('jokainen tilaus on olio, jossa summa on numero ja ruoat merkkijonotaulukko', () => {
    const tulos = ravintola.syoRavintolassa(5);
    for (const tilaus of tulos) {
      expect(tilaus).toEqual({
        summa: expect.any(Number),
        ruoat: expect.any(Array),
      });
      tilaus.ruoat.forEach((ruoka) => expect(typeof ruoka).toBe('string'));
    }
  });

  it('palauttaa undefined, jos asiakkaita on liikaa tai ei yhtään', () => {
    expect(ravintola.syoRavintolassa(16)).toBeUndefined();
    expect(ravintola.syoRavintolassa(0)).toBeUndefined();
  });

  it('heittää TypeErrorin, jos asiakkaiden määrä ei ole numero', () => {
    expect(() => ravintola.syoRavintolassa('5')).toThrowError(TypeError);
  });
});
