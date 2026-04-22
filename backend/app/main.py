from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.modules.geo import router as geo_router
from app.modules.flights import router as flights_router
from app.modules.osint import router as osint_router
from app.modules.privacy import router as privacy_router

app = FastAPI(
    title="QXPOSIT API",
    description="OSINT & Cyber Reconnaissance Platform API",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(geo_router, prefix="/api/geo", tags=["geo"])
app.include_router(flights_router, prefix="/api/flights", tags=["flights"])
app.include_router(osint_router, prefix="/api/osint", tags=["osint"])
app.include_router(privacy_router, prefix="/api/privacy", tags=["privacy"])

@app.get("/")
async def root():
    return {"message": "Welcome to QXPOSIT API", "status": "operational"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
