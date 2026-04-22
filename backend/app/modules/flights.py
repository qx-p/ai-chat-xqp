import requests
from fastapi import APIRouter, HTTPException

router = APIRouter()

# OpenSky Network API - Public access
# Note: Anonymous access has lower rate limits. 
# In production, we'd use a dedicated provider or credentials.
OPENSKY_URL = "https://opensky-network.org/api/states/all"

@router.get("/live")
async def get_live_flights(bbox: str = None):
    """
    Fetches live flight data. 
    bbox format: min_lat,max_lat,min_lon,max_lon
    """
    params = {}
    if bbox:
        # OpenSky expects: lamin, lomin, lamax, lomax
        try:
            lamin, lamax, lomin, lomax = bbox.split(',')
            params = {
                "lamin": lamin,
                "lomin": lomin,
                "lamax": lamax,
                "lomax": lomax
            }
        except ValueError:
            pass

    try:
        response = requests.get(OPENSKY_URL, params=params, timeout=10)
        data = response.json()
        
        flights = []
        if data and "states" in data and data["states"]:
            for s in data["states"]:
                # OpenSky format: [icao24, callsign, origin_country, time_position, last_contact, longitude, latitude, baro_altitude, on_ground, velocity, true_track, vertical_rate, sensors, geo_altitude, squawk, spi, position_source]
                flights.append({
                    "icao24": s[0],
                    "callsign": s[1].strip() if s[1] else "N/A",
                    "origin": s[2],
                    "lon": s[5],
                    "lat": s[6],
                    "alt": s[7],
                    "velocity": s[9],
                    "heading": s[10],
                    "on_ground": s[8],
                    "squawk": s[14]
                })
        
        return {"count": len(flights), "flights": flights[:200]} # Limit for performance
    except Exception as e:
        # Fallback or error
        return {"count": 0, "flights": [], "error": str(e)}
