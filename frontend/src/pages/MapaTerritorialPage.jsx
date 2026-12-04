import React, { useState } from 'react';
import {
    MapContainer,
    TileLayer,
    WMSTileLayer,
    GeoJSON,
    Popup,
    useMapEvents,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import huachipaLimite from '../data/huachipaLimite.json';

// Subcomponente que detecta clics sobre los puntos morados (GetFeatureInfo)
function ConsultaDenunciaClick({ activo, proxyUrl }) {
    const [infoPunto, setInfoPunto] = useState(null);
    const [cargandoInfo, setCargandoInfo] = useState(false);

    const map = useMapEvents({
        async click(e) {
            if (!activo) return;

            const puntoPixel = map.latLngToContainerPoint(e.latlng, map.getZoom());
            const size = map.getSize();
            const bounds = map.getBounds();

            const params = new URLSearchParams({
                service: 'WMS',
                version: '1.1.1',
                request: 'GetFeatureInfo',
                layers: '0',
                query_layers: '0',
                styles: '',
                bbox: `${bounds.getWest()},${bounds.getSouth()},${bounds.getEast()},${bounds.getNorth()}`,
                feature_count: '5',
                height: Math.round(size.y),
                width: Math.round(size.x),
                format: 'image/png',
                info_format: 'text/xml', // Formato XML nativo soportado por MININTER
                srs: 'EPSG:4326',
                x: Math.round(puntoPixel.x),
                y: Math.round(puntoPixel.y),
            });

            setCargandoInfo(true);
            setInfoPunto({ latlng: e.latlng, datos: null });

            try {
                const res = await fetch(`${proxyUrl}?${params.toString()}`);
                const textoXml = await res.text();

                // Parseamos el XML recibido usando el DOMParser nativo del navegador
                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(textoXml, 'text/xml');
                const campos = xmlDoc.getElementsByTagName('FIELDS');

                if (campos.length > 0) {
                    const atributos = campos[0].attributes;
                    const registro = {};

                    for (let i = 0; i < atributos.length; i++) {
                        const nombreCampo = atributos[i].name;
                        const valorCampo = atributos[i].value;
                        if (
                            !nombreCampo.toLowerCase().includes('shape') &&
                            !nombreCampo.toLowerCase().includes('objectid')
                        ) {
                            registro[nombreCampo] = valorCampo;
                        }
                    }

                    setInfoPunto({
                        latlng: e.latlng,
                        datos: registro,
                    });
                } else {
                    // Si ArcGIS devuelve etiquetas <FieldName> en lugar de <FIELDS>
                    const elementos = xmlDoc.documentElement?.children?.[0]?.children;
                    if (elementos && elementos.length > 0) {
                        const registro = {};
                        for (let el of elementos) {
                            if (
                                !el.tagName.toLowerCase().includes('shape') &&
                                !el.tagName.toLowerCase().includes('objectid')
                            ) {
                                registro[el.tagName] = el.textContent;
                            }
                        }
                        setInfoPunto({ latlng: e.latlng, datos: registro });
                    } else {
                        setInfoPunto(null);
                    }
                }
            } catch (err) {
                console.error('Error leyendo XML de denuncia:', err);
                setInfoPunto(null);
            } finally {
                setCargandoInfo(false);
            }
        },
    });

    if (!infoPunto) return null;

    return (
        <Popup position={infoPunto.latlng} onClose={() => setInfoPunto(null)}>
            <div className="min-w-60 max-w-75 text-xs text-slate-800">
                <div className="font-bold text-indigo-800 border-b border-slate-200 pb-1.5 mb-2 flex items-center justify-between">
                    <span>Ficha de Denuncia Policial</span>
                    <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">
                        MININTER
                    </span>
                </div>

                {cargandoInfo ? (
                    <p className="text-slate-500 animate-pulse py-2">Consultando base PNP...</p>
                ) : infoPunto.datos && Object.keys(infoPunto.datos).length > 0 ? (
                    <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                        {Object.entries(infoPunto.datos).map(([clave, valor]) => (
                            <div key={clave} className="flex flex-col border-b border-slate-100 pb-1">
                                <span className="text-[10px] font-bold uppercase text-slate-400">
                                    {clave.replace(/_/g, ' ')}
                                </span>
                                <span className="font-medium text-slate-800">
                                    {valor && valor !== 'Null' ? valor : 'No especificado'}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-slate-500 py-1">Sin datos registrados en este punto.</p>
                )}
            </div>
        </Popup>
    );
}
export default function MapaTerritorialPage() {
    const [capas, setCapas] = useState({
        denuncias: true,
        comisarias: true,
        sectores: false,
    });
    const [opacidad, setOpacidad] = useState(0.95);
    const [mapaBase, setMapaBase] = useState('calles');

    const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    const urlMininterDelitosProxy = `${apiBaseUrl}/api/wms-delitos`;

    const urlMininterPNP =
        'https://seguridadciudadana.mininter.gob.pe/arcgis/services/servicios_ogc/policia_nacional_peru/MapServer/WmsServer';

    return (
        <div className="w-full max-w-7xl mx-auto my-4 shadow-lg rounded-xl overflow-hidden border border-slate-200 bg-white">
            {/* Encabezado */}
            <div className="flex flex-wrap items-center justify-between bg-slate-900 px-5 py-4 border-b border-slate-700">
                <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                    <div>
                        <h1 className="text-base md:text-lg font-bold text-white leading-tight">
                            Visor Territorial y Seguridad Ciudadana — Santa María de Huachipa
                        </h1>
                        <p className="text-xs text-slate-300 mt-0.5">
                            Haz clic sobre cualquier punto morado para ver el detalle de la denuncia
                        </p>
                    </div>
                </div>

                <a
                    href="https://visor.geoperu.gob.pe/?lat=-12.0085&lng=-76.9250&zoom=15"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 sm:mt-0 inline-flex items-center gap-1.5 text-xs bg-red-600 hover:bg-red-500 text-white px-3.5 py-2 rounded-lg font-semibold shadow-sm transition"
                >
                    Abrir en GeoPerú Nacional ↗
                </a>
            </div>

            {/* Cuerpo del Visor */}
            <div className="flex flex-col md:flex-row h-[76vh] min-h-[620px]">
                {/* Panel lateral */}
                <aside className="w-full md:w-80 bg-slate-50 p-4 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col justify-between overflow-y-auto">
                    <div className="space-y-5">
                        <div>
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                                Mapa Base
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setMapaBase('calles')}
                                    className={`py-1.5 px-2 text-xs font-medium rounded-md border transition ${mapaBase === 'calles'
                                        ? 'bg-slate-800 text-white border-slate-800'
                                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                                        }`}
                                >
                                    🗺️ Calles
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setMapaBase('satelite')}
                                    className={`py-1.5 px-2 text-xs font-medium rounded-md border transition ${mapaBase === 'satelite'
                                        ? 'bg-slate-800 text-white border-slate-800'
                                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                                        }`}
                                >
                                    🛰️ Satélite
                                </button>
                            </div>
                        </div>

                        <div>
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                                Capas de Seguridad Ciudadana
                            </span>

                            <div className="space-y-2 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                                <label className="flex items-center justify-between text-sm text-slate-700 cursor-pointer">
                                    <span className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={capas.denuncias}
                                            onChange={(e) => setCapas({ ...capas, denuncias: e.target.checked })}
                                            className="rounded text-indigo-600 focus:ring-indigo-500"
                                        />
                                        <span className="font-medium">Mapa del Delito</span>
                                    </span>
                                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-700" />
                                </label>

                                <label className="flex items-center justify-between text-sm text-slate-700 cursor-pointer pt-2 border-t border-slate-100">
                                    <span className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={capas.comisarias}
                                            onChange={(e) => setCapas({ ...capas, comisarias: e.target.checked })}
                                            className="rounded text-emerald-600 focus:ring-emerald-500"
                                        />
                                        <span>Comisarías PNP</span>
                                    </span>
                                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600" />
                                </label>

                                <label className="flex items-center justify-between text-sm text-slate-700 cursor-pointer pt-2 border-t border-slate-100">
                                    <span className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={capas.sectores}
                                            onChange={(e) => setCapas({ ...capas, sectores: e.target.checked })}
                                            className="rounded text-amber-600 focus:ring-amber-500"
                                        />
                                        <span>Sectores de Patrullaje</span>
                                    </span>
                                    <span className="w-2.5 h-2.5 border border-amber-600 bg-amber-100" />
                                </label>
                            </div>
                        </div>

                        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                            <div className="flex justify-between text-xs text-slate-600 mb-1.5">
                                <span className="font-medium">Transparencia de capas</span>
                                <span className="font-bold text-slate-800">{Math.round(opacidad * 100)}%</span>
                            </div>
                            <input
                                type="range"
                                min="0.2"
                                max="1"
                                step="0.1"
                                value={opacidad}
                                onChange={(e) => setOpacidad(parseFloat(e.target.value))}
                                className="w-full accent-slate-800 cursor-pointer"
                            />
                        </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-1.5">
                        <p className="font-bold text-slate-700 uppercase text-[10px]">Leyenda Territorial</p>
                        <div className="flex items-center gap-2">
                            <span className="w-4 h-0.5 bg-red-600 inline-block" />
                            <span>Límite ref. C.P. Santa María de Huachipa</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-indigo-700 inline-block" />
                            <span>Denuncia policial (clic para detalle)</span>
                        </div>
                    </div>
                </aside>

                {/* Lienzo del Mapa */}
                <div className="flex-1 h-full relative">
                    <MapContainer
                        center={[-12.0085, -76.9250]}
                        zoom={15}
                        className="w-full h-full z-0"
                    >
                        {mapaBase === 'calles' ? (
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution="&copy; OpenStreetMap contributors"
                            />
                        ) : (
                            <TileLayer
                                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                                attribution="Tiles &copy; Esri"
                            />
                        )}

                        <GeoJSON
                            data={huachipaLimite}
                            style={{ color: '#dc2626', weight: 3, dashArray: '6, 4', fillOpacity: 0.04 }}
                        />

                        {capas.denuncias && (
                            <WMSTileLayer
                                url={urlMininterDelitosProxy}
                                layers="0"
                                format="image/png"
                                transparent={true}
                                version="1.1.1"
                                opacity={opacidad}
                                attribution="MININTER - Mapa del Delito"
                            />
                        )}

                        {capas.comisarias && (
                            <WMSTileLayer
                                url={urlMininterPNP}
                                layers="2"
                                format="image/png"
                                transparent={true}
                                version="1.1.1"
                                opacity={opacidad}
                                attribution="MININTER - PNP"
                            />
                        )}

                        {capas.sectores && (
                            <WMSTileLayer
                                url={urlMininterPNP}
                                layers="3,4"
                                format="image/png"
                                transparent={true}
                                version="1.1.1"
                                opacity={opacidad}
                                attribution="MININTER - PNP"
                            />
                        )}

                        {/* Escuchador de clics para mostrar la tabla/ficha de denuncia */}
                        <ConsultaDenunciaClick
                            activo={capas.denuncias}
                            proxyUrl={urlMininterDelitosProxy}
                        />
                    </MapContainer>
                </div>
            </div>
        </div>
    );
}