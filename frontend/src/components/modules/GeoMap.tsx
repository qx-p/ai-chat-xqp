'use client';

import React, { useEffect, useState, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Map as MapIcon, Route, Plane, Shield, Layers, Eye } from 'lucide-react';

const STYLES = {
  '2d': 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  // In SAT mode, we use the same 2D style but inject a satellite layer underneath
  'sat': 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'
};

export default function GeoMap({ searchQuery }: { searchQuery: string }) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  
  const [mapMode, setMapMode] = useState<'2d' | 'sat'>('2d');
  const [satSubMode, setSatSubMode] = useState<'normal' | 'hybrid'>('normal');
  const [showBorders, setShowBorders] = useState(true);
  const [selectedFlight, setSelectedFlight] = useState<any>(null);
  
  const markers = useRef<{ [key: string]: maplibregl.Marker }>({});
  const flightPaths = useRef<{ [key: string]: [number, number][] }>({});

  useEffect(() => {
    if (!mapContainer.current) return;

    const m = new maplibregl.Map({
      container: mapContainer.current,
      style: STYLES[mapMode] as any,
      center: [21.0122, 52.2297],
      zoom: 3,
      attributionControl: false
    });

    map.current = m;

    const resizeObserver = new ResizeObserver(() => { if (m) m.resize(); });
    resizeObserver.observe(mapContainer.current);

    m.on('style.load', () => {
      injectSatelliteSource(m);
      refreshLayers();
    });

    [100, 500, 1000, 2000].forEach(t => setTimeout(() => m.resize(), t));

    return () => {
      resizeObserver.disconnect();
      Object.values(markers.current).forEach(marker => marker.remove());
      m.remove();
      map.current = null;
    };
  }, []);

  const injectSatelliteSource = (m: maplibregl.Map) => {
    if (!m.getSource('satellite-src')) {
      m.addSource('satellite-src', {
        type: 'raster',
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256
      });
    }
  };

  const refreshLayers = () => {
    const m = map.current;
    if (!m || !m.isStyleLoaded()) return;

    try {
      // Manage Satellite Layer Visibility
      if (mapMode === 'sat') {
        if (!m.getLayer('satellite-layer')) {
          m.addLayer({
            id: 'satellite-layer',
            type: 'raster',
            source: 'satellite-src',
            paint: { 'raster-opacity': 1 }
          }, m.getLayer('background') ? 'background' : undefined); 
        }
        
        // If Hybrid is OFF (Normal Sat), hide the 2D visual elements (roads, labels)
        // Note: Carto Dark Matter uses layers starting with 'road', 'label', 'admin'
        const layers = m.getStyle().layers;
        layers.forEach(layer => {
          if (layer.id !== 'satellite-layer' && layer.id !== 'background') {
             m.setLayoutProperty(layer.id, 'visibility', satSubMode === 'hybrid' ? 'visible' : 'none');
          }
        });
      } else {
        if (m.getLayer('satellite-layer')) m.removeLayer('satellite-layer');
        // Restore visibility for 2D mode
        const layers = m.getStyle().layers;
        layers.forEach(layer => m.setLayoutProperty(layer.id, 'visibility', 'visible'));
      }

      // Flight Paths Source
      if (!m.getSource('flight-paths')) {
        m.addSource('flight-paths', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
        m.addLayer({
          id: 'flight-paths-layer', type: 'line', source: 'flight-paths',
          paint: { 'line-color': '#38BDF8', 'line-width': 2, 'line-opacity': 0.6, 'line-dasharray': [2, 2] }
        });
      }
    } catch (e) {}
  };

  useEffect(() => { refreshLayers(); }, [mapMode, satSubMode]);

  useEffect(() => {
    if (map.current) {
      map.current.setStyle(STYLES[mapMode] as any);
      setTimeout(() => map.current?.resize(), 100);
      
      if (mapMode !== 'sat') {
        Object.values(markers.current).forEach(m => m.remove());
        markers.current = {};
        flightPaths.current = {};
      }
    }
  }, [mapMode]);

  useEffect(() => {
    if (searchQuery && map.current) {
      fetch(`http://localhost:8000/api/geo/search?q=${encodeURIComponent(searchQuery)}`)
        .then(r => r.json()).then(res => {
          if (res.status === 'success' && map.current) {
            map.current.flyTo({ center: [res.data.lon, res.data.lat], zoom: 6, duration: 2500 });
          }
        });
    }
  }, [searchQuery]);

  useEffect(() => {
    const update = async () => {
      if (!map.current || mapMode !== 'sat') return;
      try {
        const res = await fetch('http://localhost:8000/api/flights/live');
        const data = await res.json();
        if (!data.flights) return;
        const currentIcaos = new Set(data.flights.map((f: any) => f.icao24));
        Object.keys(markers.current).forEach(icao => {
          if (!currentIcaos.has(icao)) { markers.current[icao].remove(); delete markers.current[icao]; delete flightPaths.current[icao]; }
        });
        const paths: any[] = [];
        data.flights.forEach((f: any) => {
          if (!f.icao24) return;
          const pos: [number, number] = [f.lon, f.lat];
          if (!flightPaths.current[f.icao24]) flightPaths.current[f.icao24] = [];
          const history = flightPaths.current[f.icao24];
          if (history.length === 0 || history[history.length-1][0] !== pos[0]) {
            history.push(pos); if (history.length > 20) history.shift();
          }
          if (history.length > 1) paths.push({ type: 'Feature', geometry: { type: 'LineString', coordinates: history } });
          if (markers.current[f.icao24]) {
            markers.current[f.icao24].setLngLat(pos);
            const el = markers.current[f.icao24].getElement();
            const icon = el.querySelector('.plane-icon-inner') as HTMLElement;
            if (icon) icon.style.transform = `rotate(${f.heading || 0}deg)`;
          } else {
            const el = document.createElement('div');
            el.className = 'custom-marker';
            el.innerHTML = `<div class="plane-icon-inner" style="transform: rotate(${f.heading || 0}deg);"><svg viewBox="0 0 24 24" width="22" height="22" fill="#38BDF8" stroke="white" stroke-width="1.5"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg></div>`;
            el.onclick = () => setSelectedFlight(f);
            markers.current[f.icao24] = new maplibregl.Marker({ element: el }).setLngLat(pos).addTo(map.current!);
          }
        });
        if (map.current.getSource('flight-paths')) (map.current.getSource('flight-paths') as maplibregl.GeoJSONSource).setData({ type: 'FeatureCollection', features: paths });
      } catch (e) {}
    };
    const interval = setInterval(update, 8000); update();
    return () => clearInterval(interval);
  }, [mapMode]);

  return (
    <div className="relative w-full h-full bg-black overflow-hidden flex flex-col">
      <div ref={mapContainer} className="absolute inset-0 w-full h-full" />
      
      <div className="absolute top-6 right-6 z-10 flex flex-col items-end gap-3">
        <div className="bg-slate-900/90 backdrop-blur-xl p-1.5 rounded-2xl border border-white/10 flex gap-1 shadow-2xl">
          <ModeBtn active={mapMode === '2d'} onClick={() => setMapMode('2d')} label="2D" />
          <ModeBtn active={mapMode === 'sat'} onClick={() => setMapMode('sat')} icon="🛰" />
        </div>

        <AnimatePresence>
          {mapMode === 'sat' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="bg-slate-900/95 backdrop-blur-xl p-4 rounded-2xl border border-white/10 flex flex-col gap-2 shadow-2xl min-w-[170px]">
              <div className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-1">Satellite Engine</div>
              <SubOpt active={satSubMode === 'normal'} onClick={() => setSatSubMode('normal')} label="Pure Satellite" />
              <SubOpt active={satSubMode === 'hybrid'} onClick={() => setSatSubMode('hybrid')} label="2D Visual Overlays" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedFlight && (
          <motion.div initial={{ x: 400 }} animate={{ x: 0 }} exit={{ x: 400 }} className="absolute top-0 right-0 h-full w-[350px] z-20 bg-slate-950/95 backdrop-blur-3xl border-l border-white/10 p-8 shadow-2xl">
             <div className="flex justify-between items-center mb-8">
                <Plane className="text-primary" size={24} />
                <button onClick={() => setSelectedFlight(null)} className="text-white/40"><X size={24} /></button>
             </div>
             <h3 className="text-2xl font-black text-white uppercase mb-1 tracking-tighter">{selectedFlight.callsign}</h3>
             <div className="space-y-4 mt-10">
                <StatBox label="Altitude" value={`${Math.round(selectedFlight.alt)} m`} />
                <StatBox label="Velocity" value={`${Math.round(selectedFlight.velocity * 3.6)} km/h`} />
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .custom-marker { cursor: pointer; z-index: 100; }
        .plane-icon-inner { transition: transform 0.8s ease-out; }
      `}</style>
    </div>
  );
}

function ModeBtn({ active, onClick, label, icon }: any) {
  return (
    <button onClick={onClick} className={`px-5 py-2.5 rounded-xl text-[10px] font-black transition-all ${active ? 'bg-primary text-slate-950 shadow-lg' : 'text-white/40 hover:text-white'}`}>{label || icon}</button>
  );
}

function SubOpt({ active, onClick, label }: any) {
  return (
    <button onClick={onClick} className={`text-left px-3 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${active ? 'text-primary bg-primary/10' : 'text-white/30 hover:text-white'}`}>{label}</button>
  );
}

function StatBox({ label, value }: any) {
  return (
    <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
      <div className="text-[10px] text-white/20 font-black uppercase mb-1">{label}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  );
}
