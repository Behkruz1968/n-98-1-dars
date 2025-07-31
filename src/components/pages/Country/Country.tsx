import React, { Component } from 'react';
import CountryCard, { type Country } from './CountryCard';

interface State {
  countries: Country[];
  form: Country;
  selectedIndex: number | null;
  showForm: boolean;
}

export default class CountryForm extends Component<{}, State> {
  state: State = {
    countries: JSON.parse(localStorage.getItem('countries') || '[]'),
    form: {
      name: '',
      capital: '',
      population: 0,
      area: 0,
      flag: '',
    },
    selectedIndex: null,
    showForm: false,
  };

  componentDidUpdate() {
    localStorage.setItem('countries', JSON.stringify(this.state.countries));
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      form: {
        ...prevState.form,
        [name]:
          name === 'population' || name === 'area'
            ? Number(value)
            : value,
      },
    }));
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { form, countries, selectedIndex } = this.state;

    if (selectedIndex !== null) {
      countries[selectedIndex] = form;
    } else {
      countries.push(form);
    }

    this.setState({
      countries,
      form: { name: '', capital: '', population: 0, area: 0, flag: '' },
      selectedIndex: null,
      showForm: false,
    });
  };

  handleView = (index: number) => {
    this.setState({
      form: this.state.countries[index],
      selectedIndex: index,
      showForm: true,
    });
  };

  handleDelete = () => {
    if (this.state.selectedIndex !== null) {
      const newCountries = [...this.state.countries];
      newCountries.splice(this.state.selectedIndex, 1);
      this.setState({
        countries: newCountries,
        form: { name: '', capital: '', population: 0, area: 0, flag: '' },
        selectedIndex: null,
        showForm: false,
      });
    }
  };

  render() {
    const { form, countries, showForm } = this.state;

    return (
      <div className="min-h-screen py-10 px-4 md:px-16 bg-gradient-to-tr from-indigo-50 to-white">
        <h1 className="text-3xl font-bold text-center mb-10">🌍 Countries of the World</h1>

        {showForm && (
          <form
            onSubmit={this.handleSubmit}
            className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mb-10"
          >
            {['name', 'capital', 'flag'].map((field) => (
              <input
                key={field}
                type="text"
                name={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field as keyof Country] as string}
                onChange={this.handleChange}
                className="border p-2 rounded shadow-sm"
              />
            ))}
            {['area', 'population'].map((field) => (
              <input
                key={field}
                type="number"
                name={field}
                placeholder={field}
                value={form[field as keyof Country] as number}
                onChange={this.handleChange}
                className="border p-2 rounded shadow-sm"
              />
            ))}
            <div className="flex gap-2 col-span-full">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
              >
                {this.state.selectedIndex !== null ? 'Update' : 'Add'} Country
              </button>
              {this.state.selectedIndex !== null && (
                <button
                  type="button"
                  onClick={this.handleDelete}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  this.setState({
                    form: { name: '', capital: '', population: 0, area: 0, flag: '' },
                    selectedIndex: null,
                    showForm: false,
                  })
                }
                className="text-gray-500 underline ml-auto"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {!showForm && (
          <button
            onClick={() => this.setState({ showForm: true })}
            className="mb-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Add New Country
          </button>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country, idx) => (
            <CountryCard
              key={`${country.name}-${idx}`}
              country={country}
              onView={() => this.handleView(idx)}
            />
          ))}
        </div>
      </div>
    );
  }
}

