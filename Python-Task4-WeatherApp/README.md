# Basic Weather App (Beginner Tier)

A command-line Python app that fetches real-time weather for a city using the OpenWeatherMap API.

## Features
- Asks for a city name and rejects empty input
- Calls the OpenWeatherMap API and parses the JSON response
- Shows temperature in °C and °F, humidity, weather condition and wind speed
- Handles errors: city not found, no internet, request timeout, invalid API key
- Keeps asking for cities until the user types `q`

## Technologies
- Python 3
- `requests` library
- OpenWeatherMap API (free tier)

## Setup
1. Install Python 3 and the library: `py -m pip install requests`
2. Get a free API key at https://openweathermap.org (a new key can take up to 2 hours to activate)
3. Copy `config_example.py` to a new file named `config.py`
4. Put your key in `config.py`: `API_KEY = "your_key_here"`
5. Run: `py weather_app.py`

## Security Note
`config.py` holds the private API key and is listed in `.gitignore`, so it is not uploaded to GitHub.

## Example Output
```
Enter a city name (or type q to quit): Bishoftu

Weather in Bishoftu, ET
------------------------------------
Temperature : 16.0 °C / 60.8 °F
Humidity    : 62%
Condition   : Few Clouds
Wind speed  : 1.06 m/s
```

## Screenshots
See the `screenshots/` folder.

## Author
Asanti Nuredin Mohammed