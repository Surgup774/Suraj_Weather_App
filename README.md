# The Daily Sky

The Daily Sky is a responsive multi-page weather application built with React. It displays current weather data for selected cities, changes its visual style based on live conditions, and remembers user preferences between visits.

## Features

- Client-side routing with React Router:
  - Home (`/`) — live weather dashboard
  - About (`/about`) — project information
  - Contact (`/contact`) — contact form and social links
- Shared navigation bar across all pages
- Live data from the OpenWeatherMap Current Weather API
- City selector: Kathmandu, London, Paris, Pokhara, Sarlahi, and Canada
- Temperature, feels-like temperature, humidity, wind speed, minimum/maximum temperature, pressure, cloudiness, visibility, and weather condition
- Celsius/Fahrenheit toggle saved in Local Storage
- Dark/light theme toggle saved in Local Storage
- Weather-specific backgrounds and animations for clear, cloudy, rainy, thunderstorm, snowy, and misty weather
- Responsive design for desktop, tablet, and mobile devices

## Technology Stack

- React
- Vite
- React Router DOM
- Axios
- OpenWeatherMap Current Weather API
- CSS

## Project Structure

```text
src/
├── Components/
│   ├── Navbar.jsx
│   └── Navbar.css
├── Pages/
│   ├── Home.jsx
│   ├── Home.css
│   ├── About.jsx
│   ├── About.css
│   ├── Contact.jsx
│   └── Contact.css
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Installation and Setup

### Prerequisites

Install [Node.js](https://nodejs.org/) version 18 or newer. You also need a free API key from [OpenWeatherMap](https://openweathermap.org/api).

### Run the Project

1. Open a terminal in the project folder.

2. Install dependencies:

```bash
npm install
```

3. Add your OpenWeatherMap API key in `src/Pages/Home.jsx`:

```js
const apiKey = "YOUR_OPENWEATHERMAP_API_KEY";
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown in the terminal, normally:

```text
http://localhost:5173
```

## Available Commands

```bash
npm run dev       # Start development server
npm run build     # Create a production build
npm run preview   # Preview production build
npm run lint      # Run ESLint checks
```

## API Integration

The Home page uses Axios to fetch current weather data from OpenWeatherMap:

```text
https://api.openweathermap.org/data/2.5/weather
```

When the user selects a city, a `useEffect` hook automatically makes a new asynchronous API request. The returned weather condition determines the dashboard’s color palette and animation.

For example:

- `Clear` uses a warm blue and yellow sky design.
- `Clouds` uses a readable blue-grey design.
- `Rain` and `Drizzle` use a darker blue rain design.
- `Thunderstorm` uses a deep purple-blue design.
- `Snow` and `Mist` use lighter backgrounds with dark readable text.

## Local Storage

The app saves preferences in the browser’s Local Storage:

| Key | Purpose |
| --- | --- |
| `theme` | Saves the selected dark or light theme. |
| `unit` | Saves Celsius (`metric`) or Fahrenheit (`imperial`). |

These preferences remain selected after refreshing or reopening the browser.

## Note About Weather Conditions

The dashboard displays the weather condition returned by OpenWeatherMap. If the API returns `Clouds`, the cloud design is shown; rain styling appears when the API returns `Rain` or `Drizzle`.

## Author

Suraj