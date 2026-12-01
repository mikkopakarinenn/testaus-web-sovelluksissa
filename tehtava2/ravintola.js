/*
TIKO RAVINTOLA
OHJELMAKOODI (päivitetty, tehtävä 2)
*/

const Ravintola = function () {
  this.alkuruoat = [
    { ruoka: 'Tomaattikeitto', hinta: 4.5 },
    { ruoka: 'Leipä', hinta: 2 },
    { ruoka: 'Vihersalaatti', hinta: 4 },
    { ruoka: 'Salsa', hinta: 3.5 },
  ];
  this.paaruoat = [
    { ruoka: 'Kalakeitto', hinta: 8 },
    { ruoka: 'Makaroonilaatikko', hinta: 6 },
    { ruoka: 'Kasvispihvi', hinta: 7 },
    { ruoka: 'Kanasalaatti', hinta: 7.5 },
  ];
  this.jalkiruoat = [
    { ruoka: 'Hedelmäsalaatti', hinta: 4 },
    { ruoka: 'Jäätelö', hinta: 3.5 },
    { ruoka: 'Pulla', hinta: 2.5 },
    { ruoka: 'Donitsi', hinta: 3 },
  ];
  this.juomat = [
    { ruoka: 'Tee', hinta: 2 },
    { ruoka: 'Kahvi', hinta: 2.5 },
    { ruoka: 'Maito', hinta: 1.5 },
    { ruoka: 'Mehu', hinta: 3 },
  ];
  this.paikkojenMaara = 15;
  this.paikat; // Tähän muuttujaan paikkojen taulukko
};

/**
 * Palauttaa satunnaisen boolean arvon
 * @return {boolean} Randomized boolean
 */
function generoiBoolean() {
  return Math.random() < 0.5;
}

/**
 * Jos 'asiakkaidenMaara' on pienempi tai yhtäsuuri kuin 'paikkojenMaara', varaa asiakkaille paikat
 * varaaPaikat-funktiolla. Luo taulukon 'tilaukset', johon tallennetaan yksittäisen asiakkaan tilaus.
 * tilaaAteria-funktiolle annetaan satunnaiset boolean arvot argumentteina.
 *
 * Palauttaa päätteeksi 'tilaukset' taulukon.
 * @param {number} asiakkaidenMaara
 * @return {object[]|undefined} Tilaukset, tai undefined jos asiakasmäärä ei kelpaa
 * @throws {Error} Jos vapaita paikkoja ei ole tarpeeksi
 */
Ravintola.prototype.syoRavintolassa = function (asiakkaidenMaara) {
  const onTilaa = this.tarkistaPaikkojenMaara(asiakkaidenMaara);
  if (!onTilaa) {
    return;
  }

  if (!this.varaaPaikat(asiakkaidenMaara)) {
    throw new Error(
      'Ravintolassa ei ole tarpeeksi vapaita paikkoja ' + asiakkaidenMaara + ' asiakkaalle.'
    );
  }

  const tilaukset = [];

  for (let i = 0; i < asiakkaidenMaara; i++) {
    console.log('-------------------------------------------------------');
    console.log(
      'Tarjoillaan asiakasta numero ' + (i + 1) + '. Mitä teille saisi olla?'
    );
    tilaukset.push(
      this.tilaaAteria(generoiBoolean(), generoiBoolean(), generoiBoolean())
    );
    console.log('Asiakkaalle tarjoiltu. Hyvää ruokahalua!');
  }
  console.log('-------------------------------------------------------');
  console.log('Kaikille asiakkaille tarjoiltu!');

  return tilaukset;
};

/**
 * Tarkistaa, että 'asiakkaidenMaara' on suurempi kuin 0, mutta pienempi tai yhtäsuuri kuin 'paikkojenMaara'.
 *
 * Kirjoittaa konsoliin tulosteen tilanteesta, ja palauttaa onnistumisen boolean arvona.
 *
 * Jos 'asiakkaidenMaara' ei ole numero, heittää TypeErrorin.
 * @param {number} asiakkaidenMaara
 * @return {boolean} Onnistuminen
 */
Ravintola.prototype.tarkistaPaikkojenMaara = function (asiakkaidenMaara) {
  if (typeof asiakkaidenMaara !== 'number') {
    throw new TypeError();
  }
  if (asiakkaidenMaara <= 0) {
    console.log(
      'Ikävä kyllä emme voi tarjoilla ' + asiakkaidenMaara + ' asiakkaalle.'
    );
    return false;
  } else if (asiakkaidenMaara <= this.paikkojenMaara) {
    console.log(
      'Tilaa on ' + asiakkaidenMaara + ' asiakkaalle. Tervetuloa ravintolaamme!'
    );
    return true;
  } else {
    console.log(
      'Ikävä kyllä ravintolaamme ei mahdu ' + asiakkaidenMaara + ' asiakasta.'
    );
    return false;
  }
};

/**
 * Ottaa parametreina 3 boolean arvoa, joiden avulla määritellään mitä ruokia asiakas tilaa.
 * Jos parametrit eivät ole tyyppiä boolean, heitetään TypeError.
 *
 * Tilatut ruoat (oliot, joissa ruoka ja hinta) tallennetaan 'ruoat' taulukkoon.
 * Lopuksi kutsutaan 'laskeLasku' funktiota, jolla lasketaan tilauksen lasku.
 *
 * @param {boolean} ottaaAlkuruoan
 * @param {boolean} ottaaJalkiruoan
 * @param {boolean} ottaaJuoman
 * @return {{summa: number, ruoat: {ruoka: string, hinta: number}[]}}
 */
Ravintola.prototype.tilaaAteria = function (
  ottaaAlkuruoan,
  ottaaJalkiruoan,
  ottaaJuoman
) {
  if (
    typeof ottaaAlkuruoan !== 'boolean' ||
    typeof ottaaJalkiruoan !== 'boolean' ||
    typeof ottaaJuoman !== 'boolean'
  ) {
    throw new TypeError();
  }

  const ruoat = [];
  let ruoka;

  if (ottaaAlkuruoan) {
    ruoka = this.palautaTaulukonSatunnainenArvo(this.alkuruoat);
    console.log('Ottaisin alkuruoaksi: ' + ruoka.ruoka);
    ruoat.push(ruoka);
  }

  ruoka = this.palautaTaulukonSatunnainenArvo(this.paaruoat);
  console.log('Ottaisin pääruoaksi: ' + ruoka.ruoka);
  ruoat.push(ruoka);

  if (ottaaJalkiruoan) {
    ruoka = this.palautaTaulukonSatunnainenArvo(this.jalkiruoat);
    console.log('Ottaisin jälkiruoaksi: ' + ruoka.ruoka);
    ruoat.push(ruoka);
  }

  if (ottaaJuoman) {
    ruoka = this.palautaTaulukonSatunnainenArvo(this.juomat);
    console.log('Ottaisin juomaksi: ' + ruoka.ruoka);
    ruoat.push(ruoka);
  }

  const summa = this.laskeLasku(ruoat);

  return { summa, ruoat };
};

/**
 * Palauttaa satunnaisen arvon annetusta taulukosta
 * @param {Array} taulukko
 * @return {*}
 */
Ravintola.prototype.palautaTaulukonSatunnainenArvo = function (taulukko) {
  return taulukko[Math.floor(Math.random() * taulukko.length)];
};

/**
 * Laskee tilauksen loppusumman tilattujen ruokien hinnoista.
 * Jos parametri ei ole taulukko, heittää TypeErrorin.
 *
 * @param {{ruoka: string, hinta: number}[]} ruoat Tilatut ruoat
 * @return {number} Loppusumma
 */
Ravintola.prototype.laskeLasku = function (ruoat) {
  if (!Array.isArray(ruoat)) {
    throw new TypeError();
  }
  return ruoat.reduce((loppuSumma, tuote) => loppuSumma + tuote.hinta, 0);
};

/**
 * Luo Ravintolan paikat-muuttujaan uuden taulukon, jonka koko määräytyy paikkojenMaara-muuttujan mukaisesti,
 * ja täyttää taulukon boolean arvolla false.
 */
Ravintola.prototype.generoiPaikat = function () {
  this.paikat = new Array(this.paikkojenMaara).fill(false);
};

/**
 * Varaa annetun määrän paikkoja 'paikat' taulukosta. Vapaa paikka on false, varattu true.
 *
 * Jos 'paikat' ei ole taulukko, se luodaan generoiPaikat-funktiolla.
 * Jos 'varauksenMaara':lle ei ole annettu arvoa, käytetään arvoa 1.
 * Jos vapaita paikkoja on vähemmän kuin 'varauksenMaara', mitään ei varata ja palautetaan false.
 * Muuten 'varauksenMaara' verran vapaita paikkoja muutetaan arvoon true ja palautetaan true.
 *
 * @param {number} [varauksenMaara=1] Varattavien paikkojen määrä
 * @return {boolean} Onnistuiko varaus
 */
Ravintola.prototype.varaaPaikat = function (varauksenMaara) {
  if (!Array.isArray(this.paikat)) {
    this.generoiPaikat();
  }

  if (varauksenMaara === undefined) {
    varauksenMaara = 1;
  }

  const vapaitaPaikkoja = this.paikat.filter((paikka) => paikka === false).length;

  if (vapaitaPaikkoja < varauksenMaara) {
    return false;
  }

  let varattu = 0;
  for (let i = 0; i < this.paikat.length && varattu < varauksenMaara; i++) {
    if (this.paikat[i] === false) {
      this.paikat[i] = true;
      varattu++;
    }
  }

  return true;
};

const ravintola = new Ravintola();

export default ravintola;
