WeatherCast 🌤️

A responsive weather dashboard built with React and Vite. WeatherCast provides current weather conditions, hourly forecasts, and a 7-day forecast, with city search and GPS-based location support.

Features

- Current Weather: View temperature, feels-like temperature, humidity, wind speed, visibility, and weather conditions.
- Hourly Forecast: View upcoming hourly weather conditions and temperatures.
- 7-Day Forecast: Check weather predictions for the coming week.
- City Search: Search for weather conditions in different cities.
- GPS Location: Get weather information based on your current location.
- Temperature Conversion: Switch between Celsius and Fahrenheit.
- Search History: Access recently searched cities.
- Favorite Cities: Save and revisit your favorite locations.
- Dark and Light Mode: Switch between themes.
- Responsive Design: Works on desktop, tablet, and mobile devices.

Technologies Used

Frontend

- React
- Vite
- Tailwind CSS
- Lucide React

APIs

- "WeatherAPI" (https://www.weatherapi.com/) – Current weather conditions.
- "Open-Meteo" (https://open-meteo.com/) – Geocoding, hourly forecasts, and 7-day forecasts.

Backend and Deployment

- Vercel Serverless Functions
- Vercel
- JavaScript

Testing and Code Quality

- Vitest
- React Testing Library
- Jest DOM
- ESLint

Project Structure

weather-app/
├── api/
│   └── current-weather.js
├── src/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   │   └── weatherApi.js
│   ├── tests/
│   ├── utils/
│   ├── App.jsx
│   └── index.css
├── .gitignore
├── eslint.config.js
├── package.json
├── vite.config.js
└── README.md

Getting Started

Prerequisites

- Node.js
- npm
- Git
- A WeatherAPI account and API key
- Vercel CLI

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd weather-app

2. Install dependencies

npm install

3. Configure the WeatherAPI key

WeatherCast uses a Vercel serverless function to protect the WeatherAPI key.

Log in to Vercel:

npx vercel login

Link the project to your Vercel project:

npx vercel link

Add the environment variable to your Vercel development environment:

npx vercel env add WEATHERAPI_KEY --environment=development

Enter your WeatherAPI key when prompted.

Pull the environment variables:

npx vercel env pull .env.local

Important: Never commit your API key or share it publicly.

4. Start the development server

Run:

npx vercel dev

Open the local URL displayed in your terminal.

«Use "vercel dev" instead of "npm run dev" when testing the complete application locally because the WeatherAPI endpoint is handled by a Vercel serverless function.»

Running Tests

Run all tests once:

npm run test:run

Start Vitest in watch mode:

npm run test

Code Quality

Run ESLint:

npm run lint

Build the production application:

npm run build

Deployment

WeatherCast is designed for deployment on Vercel.

Before deploying:

1. Configure "WEATHERAPI_KEY" in the Vercel Production environment.
2. Ensure all tests pass.
3. Ensure the production build succeeds.

Deploy using:

npx vercel --prod

Security

- The WeatherAPI key is stored as a server-side environment variable.
- The frontend communicates with the serverless endpoint instead of exposing the API key.
- Environment files containing secrets are excluded from Git.

Author

Developed as a software engineering learning project.

---

WeatherCast — Your weather, at a glance. 🌤️

## Live Demo
Visit the application: https://weathercast-mu.vercel.app
