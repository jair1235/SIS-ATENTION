import { useEffect, useState, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapaSolicitudesPage.css';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
// Fix de íconos por defecto (por si acaso)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const colorPorEstado = {
    URGENTE: 'red',
    EN_CAMINO: 'orange',
    RESUELTO: 'green',
};

function iconoPorEstado(estado) {
    const color = colorPorEstado[estado] || 'blue';
    return L.divIcon({
        className: '',
        html: `<div style="
      background-color:${color};
      width:22px;
      height:22px;
      border-radius:50%;
      border:3px solid white;
      box-shadow:0 0 10px rgba(0,0,0,0.6);
      display:block;
    "></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
        popupAnchor: [0, -11],
    });
}
export default function MapaSolicitudesPage() {
    const [solicitudes, setSolicitudes] = useState([]);

    const cargar = useCallback(() => {
        fetch('/api/solicitudes')
            .then((r) => r.json())
            .then(setSolicitudes)
            .catch((e) => console.error('Error cargando solicitudes', e));
    }, []);

    useEffect(() => {
        cargar();
        const intervalo = setInterval(cargar, 5000);
        return () => clearInterval(intervalo);
    }, [cargar]);

    return (
        <div className="mapa-page">
            <div className="mapa-header">
                <div>
                    <h1>Mapa colaborativo de solicitudes</h1>
                    <p className="subtitulo">🔴 Urgente · 🟡 Ayuda en camino · 🟢 Resuelto</p>
                </div>
                <button className="btn-primario" onClick={cargar}>Recargar</button>
            </div>

            <p className="contador">{solicitudes.length} solicitudes en el mapa</p>

            <MapContainer
                center={[4.6097, -74.0817]}
                zoom={6}
                style={{ height: '70vh', width: '100%', borderRadius: '12px' }}
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {solicitudes.map((s) => (
                    <CircleMarker
                        key={s.id}
                        center={[Number(s.latitud), Number(s.longitud)]}
                        radius={10}
                        pathOptions={{
                            color: 'white',
                            weight: 2,
                            fillColor: colorPorEstado[s.estado] || 'blue',
                            fillOpacity: 1,
                        }}
                    >
                        <Popup>
                            <strong>{s.categoria}</strong><br />
                            {s.descripcion}<br />
                            <em>Estado: {s.estado}</em>
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>
        </div>
    );
}