import requests

try:
    from config import API_KEY
except ImportError:
    API_KEY = None

URL = "https://api.openweathermap.org/data/2.5/weather"


def get_weather(city):
    """Call the API and return the parsed JSON data. Raises a clear error on failure."""
    params = {"q": city, "appid": API_KEY, "units": "metric"}

    try:
        response = requests.get(URL, params=params, timeout=10)
    except requests.exceptions.Timeout:
        raise RuntimeError("The request timed out. Check your internet and try again.")
    except requests.exceptions.ConnectionError:
        raise RuntimeError("No internet connection. Please check your network.")
    except requests.exceptions.RequestException:
        raise RuntimeError("Something went wrong while contacting the weather service.")

    if response.status_code == 401:
        raise RuntimeError("Invalid API key. A new key can take up to 2 hours to activate.")
    if response.status_code == 404:
        raise RuntimeError("City not found. Check the spelling and try again.")
    if response.status_code != 200:
        raise RuntimeError(f"Weather service error (code {response.status_code}).")

    return response.json()


def show_weather(data):
    celsius = data["main"]["temp"]
    fahrenheit = celsius * 9 / 5 + 32
    humidity = data["main"]["humidity"]
    description = data["weather"][0]["description"].title()
    wind = data["wind"]["speed"]

    print(f"\nWeather in {data['name']}, {data['sys']['country']}")
    print("-" * 36)
    print(f"Temperature : {celsius:.1f} °C / {fahrenheit:.1f} °F")
    print(f"Humidity    : {humidity}%")
    print(f"Condition   : {description}")
    print(f"Wind speed  : {wind} m/s")


def main():
    print("=== Basic Weather App ===")

    if not API_KEY or API_KEY.startswith("paste_"):
        print("Error: add your API key to config.py first.")
        return

    while True:
        city = input("\nEnter a city name (or type q to quit): ").strip()

        if city.lower() == "q":
            print("Goodbye!")
            break
        if city == "":
            print("Error: the city name cannot be empty.")
            continue

        try:
            data = get_weather(city)
            show_weather(data)
        except RuntimeError as error:
            print("Error:", error)


if __name__ == "__main__":
    main()