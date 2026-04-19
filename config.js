// ============================================================
//  Family Dashboard — Configuration
//  Fill in your API keys and calendar IDs below.
// ============================================================

const CONFIG = {

  // ----------------------------------------------------------
  //  GOOGLE CALENDAR API
  //  1. Go to https://console.cloud.google.com
  //  2. Create a project (or use existing)
  //  3. Enable "Google Calendar API"
  //  4. Create an API key (APIs & Services > Credentials)
  //  5. (Optional) Restrict the key to Google Calendar API
  // ----------------------------------------------------------
  GOOGLE_API_KEY: 'YOUR_GOOGLE_CALENDAR_API_KEY',

  // ----------------------------------------------------------
  //  CALENDARS
  //  Each entry: { id, name, color }
  //  To find your calendar ID:
  //    Google Calendar > Settings > (calendar) > "Integrate calendar"
  //    It looks like: user@gmail.com or a long string@group.calendar.google.com
  // ----------------------------------------------------------
  CALENDARS: [
    { id: 'chad.m.facchine@gmail.com',                          name: 'Chad',           color: '#6C9BF2' },
    { id: 'chad@revolution-es.com',                             name: 'Chad - Work',    color: '#4A7BF7' },
    { id: 'candace@example.com',                                name: 'Candace',        color: '#E94560' },
    { id: 'easton@example.com',                                 name: 'Easton',         color: '#45CB85' },
    { id: 'ari@example.com',                                    name: 'Ari',            color: '#F5A623' },
    { id: 'addressbook#contacts@group.v.calendar.google.com',   name: 'Birthdays',      color: '#D45BDE' },
    { id: 'en.usa#holiday@group.v.calendar.google.com',         name: 'US Holidays',    color: '#8B8B8B' },
  ],

  // ----------------------------------------------------------
  //  OPENWEATHERMAP
  //  1. Sign up at https://openweathermap.org/api
  //  2. Get a free API key (Current + 5-day forecast)
  //  3. Paste it below
  // ----------------------------------------------------------
  WEATHER_API_KEY: 'YOUR_OPENWEATHERMAP_API_KEY',

  // ----------------------------------------------------------
  //  LOCATION  (Brookville, PA)
  // ----------------------------------------------------------
  LOCATION: {
    lat: 41.1615,
    lon: -79.0828,
    name: 'Brookville, PA',
  },

  // ----------------------------------------------------------
  //  DISPLAY OPTIONS
  // ----------------------------------------------------------
  THEME: {
    bg:          '#0f0f1a',
    cardBg:      'rgba(255,255,255,0.06)',
    cardBorder:  'rgba(255,255,255,0.08)',
    accent:      '#6C9BF2',
    accentAlt:   '#E94560',
    textPrimary: '#ffffff',
    textMuted:   'rgba(255,255,255,0.55)',
  },

  // Refresh intervals (milliseconds)
  WEATHER_REFRESH:  600000,   // 10 minutes
  CALENDAR_REFRESH: 300000,   // 5 minutes
  CLOCK_REFRESH:    1000,     // 1 second
};
