import { describe, it, expect, vi, beforeAll, beforeEach, afterAll } from 'vitest';
import ravintola from '../tehtava2/ravintola.js';

// Piilotetaan ohjelman konsolitulosteet testiajosta
beforeAll(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {});
});
afterAll(() => {
  vi.restoreAllMocks();
});

describe('generoiPaikat', () => {
  it('luo paikat-muuttujaan paikkojenMaara verran vapaita (false) paikkoja', () => {
    ravintola.paikat = undefined;
    ravintola.generoiPaikat();
    expect(ravintola.paikat).toHaveLength(ravintola.paikkojenMaara);
    expect(ravintola.paikat.every((p) => p === false)).toBe(true);
  });

  it('nollaa aiemmat varaukset', () => {
    ravintola.paikat = [true, true];
    ravintola.generoiPaikat();
    expect(ravintola.paikat).toEqual(new Array(15).fill(false));
  });
});

describe('varaaPaikat', () => {
  beforeEach(() => {
    ravintola.paikat = undefined;
  });

  it('luo paikat, jos niitä ei ole, ja varaa oletuksena yhden', () => {
    expect(ravintola.varaaPaikat()).toBe(true);
    expect(ravintola.paikat).toHaveLength(15);
    expect(ravintola.paikat.filter((p) => p)).toHaveLength(1);
  });

  it('palauttaa false eikä muuta paikkoja, jos tilaa ei ole tarpeeksi', () => {
    ravintola.paikat = [true, false, true];
    expect(ravintola.varaaPaikat(2)).toBe(false);
    expect(ravintola.paikat).toEqual([true, false, true]);
  });

  it('täyttää vain vapaat paikat', () => {
    ravintola.paikat = [true, false, true, false];
    expect(ravintola.varaaPaikat(2)).toBe(true);
    expect(ravintola.paikat).toEqual([true, true, true, true]);
  });
});

// Testitapaukset 1 ja 2 jakavat saman ravintolan tilan, joten ne ajetaan peräkkäin.
describe('syoRavintolassa ja paikkavaraukset', () => {
  beforeAll(() => {
    ravintola.paikat = undefined; // tyhjä ravintola, 15 paikkaa
  });

  it('Testitapaus 1: onnistuu, kun asiakkaita on enintään paikkojen määrä', () => {
    const tilaukset = ravintola.syoRavintolassa(5);
    expect(tilaukset).toHaveLength(5);
    expect(ravintola.paikat.filter((p) => p)).toHaveLength(5);
  });

  it('Testitapaus 2: 10 asiakasta mahtuu vielä, mutta sen jälkeen 6 ei mahdu', () => {
    // 15 - 5 = 10 vapaata paikkaa
    expect(() => ravintola.syoRavintolassa(10)).not.toThrowError();
    expect(() => ravintola.syoRavintolassa(6)).toThrowError(/ei ole tarpeeksi vapaita paikkoja/);
    expect(ravintola.paikat.every((p) => p === true)).toBe(true);
  });
});

describe('Testitapaus 3: laskeLasku uudella ohjelmakoodilla', () => {
  it('laskee tilauksen ruokien hinnat yhteen', () => {
    // Arrange
    const ruoat = [ravintola.alkuruoat[0], ravintola.paaruoat[0], ravintola.juomat[3]];
    // Act
    const tulos = ravintola.laskeLasku(ruoat);
    // Assert
    expect(tulos).toBeCloseTo(4.5 + 8 + 3);
  });

  it('palauttaa pelkän pääruoan hinnan', () => {
    expect(ravintola.laskeLasku([ravintola.paaruoat[1]])).toBe(6);
  });

  it('palauttaa 0 tyhjälle tilaukselle', () => {
    expect(ravintola.laskeLasku([])).toBe(0);
  });

  it('heittää TypeErrorin, jos parametri ei ole taulukko', () => {
    expect(() => ravintola.laskeLasku(true, false, true)).toThrowError(TypeError);
  });

  it('tilaaAteria-funktion summa vastaa tilattujen ruokien hintoja', () => {
    const { summa, ruoat } = ravintola.tilaaAteria(true, true, true);
    expect(ruoat).toHaveLength(4);
    expect(summa).toBeCloseTo(ruoat.reduce((s, r) => s + r.hinta, 0));
  });

  it('jokaisella ruoalla on nimi ja numeerinen hinta', () => {
    const kaikki = [
      ...ravintola.alkuruoat,
      ...ravintola.paaruoat,
      ...ravintola.jalkiruoat,
      ...ravintola.juomat,
    ];
    for (const tuote of kaikki) {
      expect(tuote).toEqual({ ruoka: expect.any(String), hinta: expect.any(Number) });
    }
  });
});
