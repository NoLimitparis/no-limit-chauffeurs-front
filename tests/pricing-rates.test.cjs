const assert = require('node:assert/strict');
const { test } = require('node:test');

test('December 9 pricing updates, UK minimums and mileage match the approved grid', async () => {
  const { COUNTRIES, VEHICLES, minimumHours, getStartingPrices, INCLUDED_KM_PER_HOUR, EXTRA_KILOMETRE_RATES } =
    await import('../src/app/lib/pricing/rates.js');
  const france = COUNTRIES.find(country => country.id === 'france');
  const rangeRoverIndex = VEHICLES.findIndex(vehicle => vehicle.id === 'range-rover');
  const rates = Object.fromEntries(france.cities.map(city => [city.name, city.prices[rangeRoverIndex]]));
  assert.deepEqual(rates, {
    Paris: [495, 200], Monaco: [420, 245], Cannes: [400, 200], 'Saint-Tropez': [465, 200],
    Bordeaux: [495, 200], Courchevel: [685, 245], 'Megève': [575, 245],
  });
  const uk = COUNTRIES.find(country => country.id === 'united-kingdom');
  assert.equal(uk.vat, '20%');
  assert.equal(uk.cities[0].name, 'London');
  assert.deepEqual(uk.cities[0].prices, [[240,100],[295,125],[295,135],[490,190],[535,235]]);
  assert.deepEqual(VEHICLES.map(vehicle => minimumHours(uk.cities[0], vehicle)), [4,4,4,5,5]);
  assert.deepEqual(VEHICLES.map(vehicle => minimumHours(france.cities[0], vehicle)), [2,4,4,6,6]);
  assert.equal(INCLUDED_KM_PER_HOUR, 20);
  assert.deepEqual(EXTRA_KILOMETRE_RATES, [2.50,3,3.50,5,6]);
  assert.deepEqual(getStartingPrices(), { airportFrom:'€135', hourlyFrom:'€90', sClassFrom:'€190', rangeRoverFrom:'€355', maybachFrom:'€420' });
});
