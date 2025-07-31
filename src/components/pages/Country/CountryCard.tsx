import React from 'react';

export interface Country {
  name: string;
  capital: string;
  population: number;
  area: number;
  flag: string;
}

interface Props {
  country: Country;
  onView: () => void;
}

const CountryCard: React.FC<Props> = ({ country, onView }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300 border border-gray-200">
      <img
        src={country.flag}
        alt={`${country.name} flag`}
        className="h-40 w-full object-cover"
      />
      <div className="p-5 space-y-2">
        <h2 className="text-xl font-bold text-indigo-800">{country.name}</h2>
        <p className="text-sm text-gray-500">
          <span className="font-medium text-gray-700">Capital:</span> {country.capital}
        </p>
        <div className="flex justify-between text-sm text-gray-600">
          <div>
            <span className="block text-xs text-gray-400">Area</span>
            <span className="font-semibold">{country.area.toLocaleString()} km²</span>
          </div>
          <div>
            <span className="block text-xs text-gray-400">Population</span>
            <span className="font-semibold">{country.population.toLocaleString()}</span>
          </div>
        </div>
        <button
          className="mt-3 w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition"
          onClick={onView}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default CountryCard;
