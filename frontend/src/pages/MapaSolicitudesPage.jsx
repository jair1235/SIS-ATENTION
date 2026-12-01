import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './MapaSolicitudesPage.css';
import { listarUsuarios } from '../api/usuarios';
import { listarSolicitudes, crearSolicitud, cambiarEstadoSolicitud } from '../api/solicitudes';

const ESTADOS = {
    URGENTE: { etiqueta: 'Urgente', color: '#d62828' },
    EN_CAMINO: { etiqueta: 'Ayuda en camino', color: '#f29e1f' },
    RESUELTO: { etiqueta: 'Resuelto', color: '#2a9d4b' },
};

const CATEGORIAS = {
    ASISTENCIA_BASICA: 'Asistencia básica',
    ALIMENTOS: 'Alimentos',
    AGUA: 'Agua',
    REFUGIO: 'Refugio',
    PRIMEROS_AUXILIOS: 'Primeros auxilios',
    HERRAMIENTAS: 'Herramientas',
    TRANSPORTE: 'Transporte',
    MANO_OBRA: 'Mano de obra',
    OTRO: 'Otro',
};

const FORM_VACIO = { categoria: 'ASISTENCIA_BASICA', descripcion: '', direccionReferencia: '' };
const CENTRO_COLOMBIA = [4.6097, -74.0817];

function guardarUsuarioId(id) {
    try { localStorage.setItem('sisatention.usuarioId', String(id)); } catch { /* sin storage */ }
}
function leerUsuarioId() {
    try { return localStorage.getItem('sisatention.usuarioId') || ''; } catch { return ''; }
}

/** Captura los clics sobre el mapa para elegir la ubicación de la nueva solicitud. */
function SelectorDeUbicacion({ onSeleccionar }) {
    useMapEvents({
        click(e) {
            onSeleccionar({ lat: e.latlng.lat, lng: e.latlng.lng });
        },
    });
    return null;
}

/** Mueve la vista del mapa cuando se usa "Mi ubicación". */
function Recentrar({ destino }) {
    const map = useMap();
    useEffect(() => {
        if (destino) map.flyTo([destino.lat, destino.lng], 15);
    }, [destino, map]);
    return null;
}

function formatearFecha(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function MapaSolicitudesPage() {
    const [solicitudes, setSolicitudes] = useState([]);
    const [usuarios, setUsuarios] = useState([]);
    const [filtro, setFiltro] = useState('TODAS');
    const [usuarioId, setUsuarioId] = useState(leerUsuarioId());
    const [form, setForm] = useState(FORM_VACIO);
    const [punto, setPunto] = useState(null);
    const [centrarEn, setCentrarEn] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState(null);
    const [mensaje, setMensaje] = useState(null);
    const [errorCarga, setErrorCarga] = useState(false);

    const cargar = useCallback(async () => {
        try {
            setSolicitudes(await listarSolicitudes());
            setErrorCarga(false);
        } catch (e) {
            console.error('Error cargando solicitudes', e);
            setErrorCarga(true);
        }
    }, []);

    useEffect(() => {
        cargar();
        const intervalo = setInterval(cargar, 5000);
        return () => clearInterval(intervalo);
    }, [cargar]);

    useEffect(() => {
        listarUsuarios().then(setUsuarios).catch((e) => console.error('Error cargando usuarios', e));
    }, []);

    const mostrarMensaje = (texto) => {
        setMensaje(texto);
        setTimeout(() => setMensaje(null), 4000);
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleUsuario = (e) => {
        setUsuarioId(e.target.value);
        guardarUsuarioId(e.target.value);
    };

    const usarMiUbicacion = () => {
        if (!navigator.geolocation) {
            setError('Tu navegador no permite obtener la ubicación.');
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const p = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                setPunto(p);
                setCentrarEn(p);
                setError(null);
            },
            () => setError('No se pudo obtener tu ubicación. Haz clic en el mapa para elegirla.'),
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        if (!punto) {
            setError('Haz clic en el mapa para marcar dónde se necesita la ayuda.');
            return;
        }
        setEnviando(true);
        try {
            await crearSolicitud({
                usuarioId: Number(usuarioId),
                categoria: form.categoria,
                descripcion: form.descripcion,
                direccionReferencia: form.direccionReferencia,
                latitud: Number(punto.lat.toFixed(8)),
                longitud: Number(punto.lng.toFixed(8)),
            });
            setForm(FORM_VACIO);
            setPunto(null);
            mostrarMensaje('¡Solicitud registrada! Ya aparece en el mapa.');
            cargar();
        } catch (err) {
            setError(err.response?.data?.message || 'No se pudo guardar la solicitud. ¿Está el servidor encendido?');
        } finally {
            setEnviando(false);
        }
    };

    const cambiarEstado = async (id, nuevoEstado) => {
        try {
            await cambiarEstadoSolicitud(id, nuevoEstado);
            cargar();
        } catch (err) {
            console.error('Error cambiando estado', err);
            setError('No se pudo cambiar el estado de la solicitud.');
        }
    };

    const conteo = useMemo(() => {
        const c = { URGENTE: 0, EN_CAMINO: 0, RESUELTO: 0 };
        solicitudes.forEach((s) => { if (c[s.estado] !== undefined) c[s.estado] += 1; });
        return c;
    }, [solicitudes]);

    const visibles = filtro === 'TODAS' ? solicitudes : solicitudes.filter((s) => s.estado === filtro);

    return (
        <div className="mapa-page">
            {mensaje && <div className="toast-exito">{mensaje}</div>}

            <div className="mapa-header">
                <div>
                    <h1>Mapa colaborativo de solicitudes</h1>
                    <p className="subtitulo">
                        Haz clic en el mapa para marcar dónde se necesita ayuda y registra la solicitud.
                    </p>
                </div>
                <button className="btn-primario" onClick={cargar}>Recargar</button>
            </div>

            {errorCarga && (
                <p className="aviso-error">No se pudo conectar con el servidor. Verifica que el backend esté encendido.</p>
            )}

            <div className="filtros">
                <button
                    className={`chip ${filtro === 'TODAS' ? 'activo' : ''}`}
                    onClick={() => setFiltro('TODAS')}
                >
                    Todas ({solicitudes.length})
                </button>
                {Object.entries(ESTADOS).map(([clave, { etiqueta, color }]) => (
                    <button
                        key={clave}
                        className={`chip ${filtro === clave ? 'activo' : ''}`}
                        onClick={() => setFiltro(clave)}
                    >
                        <span className="punto" style={{ background: color }} />
                        {etiqueta} ({conteo[clave]})
                    </button>
                ))}
            </div>

            <div className="mapa-layout">
                <div className="mapa-contenedor">
                    <MapContainer center={CENTRO_COLOMBIA} zoom={6} className="mapa">
                        <TileLayer
                            attribution='&copy; OpenStreetMap'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <SelectorDeUbicacion onSeleccionar={setPunto} />
                        <Recentrar destino={centrarEn} />

                        {visibles.map((s) => (
                            <CircleMarker
                                key={s.id}
                                center={[Number(s.latitud), Number(s.longitud)]}
                                radius={10}
                                pathOptions={{
                                    color: 'white',
                                    weight: 2,
                                    fillColor: ESTADOS[s.estado]?.color || 'blue',
                                    fillOpacity: 1,
                                }}
                            >
                                <Popup>
                                    <div className="popup-solicitud">
                                        <strong>{CATEGORIAS[s.categoria] || s.categoria}</strong>
                                        <p>{s.descripcion}</p>
                                        {s.direccionReferencia && <p className="detalle">📍 {s.direccionReferencia}</p>}
                                        <p className="detalle">
                                            Solicita: {s.solicitanteNombre}<br />
                                            {formatearFecha(s.fechaCreacion)}
                                        </p>
                                        <p>
                                            <span
                                                className="estado-tag"
                                                style={{ background: ESTADOS[s.estado]?.color }}
                                            >
                                                {ESTADOS[s.estado]?.etiqueta || s.estado}
                                            </span>
                                        </p>
                                        <div className="popup-acciones">
                                            {Object.entries(ESTADOS)
                                                .filter(([clave]) => clave !== s.estado)
                                                .map(([clave, { etiqueta }]) => (
                                                    <button key={clave} onClick={() => cambiarEstado(s.id, clave)}>
                                                        Marcar: {etiqueta}
                                                    </button>
                                                ))}
                                        </div>
                                    </div>
                                </Popup>
                            </CircleMarker>
                        ))}

                        {punto && (
                            <CircleMarker
                                center={[punto.lat, punto.lng]}
                                radius={14}
                                pathOptions={{
                                    color: '#1d4ed8',
                                    weight: 3,
                                    dashArray: '4 4',
                                    fillColor: '#3b82f6',
                                    fillOpacity: 0.35,
                                }}
                            />
                        )}
                    </MapContainer>
                </div>

                <form className="card panel-form" onSubmit={handleSubmit}>
                    <h2>Nueva solicitud de ayuda</h2>

                    {error && <p className="aviso-error">{error}</p>}

                    <div className={`ubicacion ${punto ? 'lista' : ''}`}>
                        {punto
                            ? <>📍 {punto.lat.toFixed(5)}, {punto.lng.toFixed(5)}</>
                            : <>Haz clic en el mapa para elegir la ubicación</>}
                    </div>
                    <button type="button" className="btn-secundario" onClick={usarMiUbicacion}>
                        Usar mi ubicación
                    </button>

                    <label>
                        Solicitante
                        <select value={usuarioId} onChange={handleUsuario} required>
                            <option value="">Selecciona un usuario…</option>
                            {usuarios.map((u) => (
                                <option key={u.id} value={u.id}>{u.nombre} ({u.rol})</option>
                            ))}
                        </select>
                    </label>
                    {usuarios.length === 0 && (
                        <p className="detalle">
                            Aún no hay usuarios. <Link to="/">Registra uno primero</Link>.
                        </p>
                    )}

                    <label>
                        Categoría
                        <select name="categoria" value={form.categoria} onChange={handleChange}>
                            {Object.entries(CATEGORIAS).map(([clave, etiqueta]) => (
                                <option key={clave} value={clave}>{etiqueta}</option>
                            ))}
                        </select>
                    </label>

                    <label>
                        Descripción
                        <textarea
                            name="descripcion"
                            rows={3}
                            value={form.descripcion}
                            onChange={handleChange}
                            placeholder="¿Qué necesitas y cuántas personas hay?"
                            required
                        />
                    </label>

                    <label>
                        Referencia de la dirección (opcional)
                        <input
                            name="direccionReferencia"
                            value={form.direccionReferencia}
                            onChange={handleChange}
                            placeholder="Barrio, calle o punto de referencia"
                        />
                    </label>

                    <button type="submit" className="btn-primario" disabled={enviando}>
                        {enviando ? 'Guardando…' : 'Registrar solicitud'}
                    </button>
                </form>
            </div>
        </div>
    );
}
