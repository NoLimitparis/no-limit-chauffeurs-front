"use client";

import { createContext, useContext, useState } from "react";
import { COUNTRIES } from "@/app/lib/pricing/rates";

// Shares the city picked in the pricing explorer with the pricing hero,
// whose background shows that city's hero image from Strapi.
const PricingCityContext = createContext(null);

export function PricingCityProvider({ heroImages = {}, children }) {
  const [countryId, setCountryId] = useState(COUNTRIES[0].id);
  const [cityName, setCityName] = useState(COUNTRIES[0].cities[0].name);

  const country = COUNTRIES.find((c) => c.id === countryId) ?? COUNTRIES[0];
  const city = country.cities.find((c) => c.name === cityName) ?? country.cities[0];

  const pickCountry = (c) => {
    setCountryId(c.id);
    setCityName(c.cities[0].name);
  };

  return (
    <PricingCityContext.Provider
      value={{ country, city, pickCountry, pickCity: setCityName, heroImages }}
    >
      {children}
    </PricingCityContext.Provider>
  );
}

export const usePricingCity = () => useContext(PricingCityContext);
