import { useEffect, useMemo, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet'
import L from 'leaflet'
import { LocateFixed, MapPin, Navigation } from 'lucide-react'

const MUNI_COORDS = [-12.01683, -76.9489]

const muniIcon = L.divIcon({
    className: '',
    html: `<div style="background:#047857;color:#fff;padding:6px 10px;border-radius:999px;font-weight:700;font-size:12px;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.2);border:2px solid #fff;">Muni Huachipa</div>`,
    iconSize: [110, 32],
    iconAnchor: [55, 16],
})

const userIcon = L.divIcon({
    className: '',
    html: `<div style="width:18px;height:18px;background:#2563eb;border:3px solid #fff;border-radius:999px;box-shadow:0 0 0 6px rgba(37,99,235,.25);"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
})

function MapController({ userPos, focusMode, resetTrigger }) {
    const map = useMap()
    const hasFittedOnceRef = useRef(false)

    useEffect(() => {
        if (focusMode === 'muni') {
            map.setView(MUNI_COORDS, 15, { animate: true })
            return
        }

        if (focusMode === 'user' && userPos) {
            map.setView([userPos.lat, userPos.lng], 16, { animate: true })
            return
        }

        if (userPos) {
            const bounds = L.latLngBounds([MUNI_COORDS, [userPos.lat, userPos.lng]])
            if (!hasFittedOnceRef.current || resetTrigger > 0) {
                map.fitBounds(bounds, { padding: [56, 56], maxZoom: 16, animate: true })
                hasFittedOnceRef.current = true
            }
        }
    }, [map, userPos, focusMode, resetTrigger])

    return null
}

function getDistanceKm([lat1, lon1], [lat2, lon2]) {
    const toRad = (deg) => (deg * Math.PI) / 180
    const r = 6371
    const dLat = toRad(lat2 - lat1)
    const dLon = toRad(lon2 - lon1)
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
    return (r * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2)
}

export default function HuachipaLiveMap() {
    const [userPos, setUserPos] = useState(null)
    const [geoStatus, setGeoStatus] = useState('Solicitando permiso de ubicación...')
    const [focusMode, setFocusMode] = useState('both') // 'both' | 'muni' | 'user'
    const [resetTrigger, setResetTrigger] = useState(0)

    useEffect(() => {
        if (!('geolocation' in navigator)) {
            setGeoStatus('Tu navegador no soporta geolocalización en tiempo real.')
            return
        }

        const watchId = navigator.geolocation.watchPosition(
            (pos) => {
                setUserPos({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                    accuracy: pos.coords.accuracy || 25,
                })
                setGeoStatus('Ubicación en tiempo real activa')
            },
            (err) => {
                if (err.code === err.PERMISSION_DENIED) {
                    setGeoStatus('Permiso denegado: se muestra solo la Municipalidad de Huachipa.')
                } else {
                    setGeoStatus('No se pudo obtener tu posición actual.')
                }
            },
            {
                enableHighAccuracy: true,
                maximumAge: 3000,
                timeout: 15000,
            },
        )

        return () => navigator.geolocation.clearWatch(watchId)
    }, [])

    const distanceText = useMemo(() => {
        if (!userPos) return null
        return `${getDistanceKm(MUNI_COORDS, [userPos.lat, userPos.lng])} km aprox.`
    }, [userPos])

    const directionsHref = userPos
        ? `https://www.google.com/maps/dir/?api=1&origin=${userPos.lat},${userPos.lng}&destination=${MUNI_COORDS[0]},${MUNI_COORDS[1]}`
        : `https://www.google.com/maps/dir/?api=1&destination=${MUNI_COORDS[0]},${MUNI_COORDS[1]}`

    return (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs sm:text-sm text-slate-600">
                    <span className="font-semibold text-slate-800">{geoStatus}</span>
                    {distanceText && <span className="ml-2 text-emerald-700 font-semibold">· Distancia: {distanceText}</span>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            setFocusMode('both')
                            setResetTrigger((n) => n + 1)
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-600 hover:text-emerald-700 cursor-pointer">
                        <MapPin className="w-3.5 h-3.5" />
                        Ver ambos
                    </button>
                    {userPos && (
                        <button
                            type="button"
                            onClick={() => {
                                setFocusMode('user')
                                setResetTrigger((n) => n + 1)
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-700 cursor-pointer" >
                            <LocateFixed className="w-3.5 h-3.5" />
                            Mi ubicación
                        </button>
                    )}
                    <a
                        href={directionsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800" >
                        <Navigation className="w-3.5 h-3.5" />
                        Ruta en Google Maps
                    </a>
                </div>
            </div>
            <div className="w-full h-[360px] sm:h-[420px] z-0">
                <MapContainer center={MUNI_COORDS} zoom={15} className="w-full h-full z-0">
                    <TileLayer
                        attribution="&copy; OpenStreetMap contributors"
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
                    <MapController userPos={userPos} focusMode={focusMode} resetTrigger={resetTrigger} />
                    <Marker position={MUNI_COORDS} icon={muniIcon}>
                        <Popup>
                            <strong>Municipalidad de Santa María de Huachipa</strong>
                            <br />
                            Sede principal
                        </Popup>
                    </Marker>
                    {userPos && (
                        <>
                            <Circle
                                center={[userPos.lat, userPos.lng]}
                                radius={Math.min(userPos.accuracy, 250)}
                                pathOptions={{ color: '#2563eb', fillColor: '#3b82f6', fillOpacity: 0.15 }}
                            />
                            <Marker position={[userPos.lat, userPos.lng]} icon={userIcon}>
                                <Popup>Estás aquí (tiempo real)</Popup>
                            </Marker>
                        </>
                    )}
                </MapContainer>
            </div>
        </div>
    )
}