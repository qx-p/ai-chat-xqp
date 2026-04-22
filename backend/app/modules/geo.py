import httpx
from fastapi import APIRouter, Query

router = APIRouter()

@router.get("/search")
async def geo_search(q: str = Query(..., description="Query: country, city, street")):
    """Searches for a location using Nominatim (OSM) and detects type."""
    # Special handling for "Poland/Warsaw/Street" format
    query = q.replace("/", ", ")
    
    async with httpx.AsyncClient() as client:
        # User-Agent is required by Nominatim
        headers = {"User-Agent": "QXPOSIT-Intelligence-Center/1.0"}
        url = f"https://nominatim.openstreetmap.org/search?q={query}&format=json&addressdetails=1&limit=1&polygon_geojson=1"
        
        try:
            res = await client.get(url, headers=headers)
            results = res.json()
            
            if not results:
                return {"status": "error", "message": "Location not found"}
            
            loc = results[0]
            # Determine type
            loc_type = "street"
            if loc["type"] in ["administrative", "country"]: loc_type = "country"
            elif loc["type"] in ["city", "town", "village"]: loc_type = "city"
            
            return {
                "status": "success",
                "type": loc_type,
                "data": {
                    "lat": float(loc["lat"]),
                    "lon": float(loc["lon"]),
                    "display_name": loc["display_name"],
                    "osm_id": loc["osm_id"],
                    "osm_type": loc["osm_type"],
                    "geojson": loc.get("geojson")
                }
            }
        except Exception as e:
            return {"status": "error", "message": str(e)}

@router.get("/ip-location")
async def ip_location():
    """Fetches current user's location based on IP."""
    async with httpx.AsyncClient() as client:
        try:
            res = await client.get("http://ip-api.com/json/")
            return res.json()
        except:
            return {"status": "error"}
