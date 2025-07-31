ximport React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 to-white px-4 md:px-16 py-10">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
          Welcome to Our App
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Explore countries around the world and discover amazing movies. 
          Manage your collections and learn about different cultures and entertainment.
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Countries Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition duration-300 border border-gray-200">
            <div className="text-4xl mb-4">🌍</div>
            <h2 className="text-2xl font-bold text-indigo-700 mb-4">Countries</h2>
            <p className="text-gray-600 mb-6">
              Discover countries from around the world. Add, edit, and explore information 
              about different nations, their capitals, populations, and more.
            </p>
            <Link
              to="/countries"
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition duration-300 font-medium"
            >
              Explore Countries
            </Link>
          </div>

          {/* Movies Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition duration-300 border border-gray-200">
            <div className="text-4xl mb-4">🎬</div>
            <h2 className="text-2xl font-bold text-yellow-700 mb-4">Movies</h2>
            <p className="text-gray-600 mb-6">
              Build your movie collection. Add your favorite films, rate them, 
              and keep track of genres and details about the movies you love.
            </p>
            <Link
              to="/movies"
              className="inline-block bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition duration-300 font-medium"
            >
              Browse Movies
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">Features</h3>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl mb-3">💾</div>
              <h4 className="font-semibold text-gray-800 mb-2">Local Storage</h4>
              <p className="text-sm text-gray-600">
                Your data is saved locally in your browser
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">📱</div>
              <h4 className="font-semibold text-gray-800 mb-2">Responsive</h4>
              <p className="text-sm text-gray-600">
                Works perfectly on all device sizes
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">⚡</div>
              <h4 className="font-semibold text-gray-800 mb-2">Fast & Modern</h4>
              <p className="text-sm text-gray-600">
                Built with React and TypeScript
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;