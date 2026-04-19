# Family Dashboard

A clean, minimalist family dashboard hosted on GitHub Pages. Displays a live clock, weather, 7-day forecast, to-do list, and a multi-calendar family view powered by Google Calendar.

## Setup

### 1. Google Calendar API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (or select existing)
3. Go to **APIs & Services > Library**, search for **Google Calendar API**, and enable it
4. Go to **APIs & Services > Credentials**, click **Create Credentials > API Key**
5. (Recommended) Click **Restrict Key** and limit it to **Google Calendar API**
6. Copy the key and paste it into `config.js` as `GOOGLE_API_KEY`

### 2. Make Your Google Calendars Accessible

For each calendar you want displayed:

1. Open [Google Calendar](https://calendar.google.com)
2. Click the three dots next to the calendar name > **Settings and sharing**
3. Under **Access permissions**, check **Make available to public** (or "See all event details")
4. Under **Integrate calendar**, copy the **Calendar ID**
5. Update the `CALENDARS` array in `config.js` with the correct IDs

### 3. OpenWeatherMap API Key

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Go to your **API Keys** tab and copy your key
3. Paste it into `config.js` as `WEATHER_API_KEY`

### 4. Update Location

Edit `LOCATION` in `config.js` with your latitude, longitude, and city name.

### 5. Deploy to GitHub Pages

1. Create a new GitHub repository
2. Push `index.html`, `config.js`, and this `README.md` to the repo
3. Go to **Settings > Pages**
4. Under **Source**, select **Deploy from a branch** > **main** > **/ (root)**
5. Your dashboard will be live at `https://yourusername.github.io/repo-name/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Dashboard UI and all logic |
| `config.js` | API keys, calendar IDs, and settings |
| `README.md` | This file |

## Features

- Real-time clock and date
- Current weather with humidity, wind, pressure, feels-like
- 7-day weather forecast
- Multi-calendar month view with color-coded events
- Upcoming events sidebar
- Local to-do list (stored in browser)
- Dark minimalist theme optimized for portrait displays (1080x1920)

## Notes

- **To-do list** is stored in the browser's localStorage. It does not sync across devices.
- **Media player** section is a static placeholder since HA media control can't be accessed from a static site without additional backend setup.
- Calendar events refresh every 5 minutes, weather every 10 minutes.
- The free OpenWeatherMap tier provides a 5-day forecast (not 7). The dashboard shows whatever is available.
