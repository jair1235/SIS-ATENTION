import { useEffect, useState } from 'react';
import UsuarioForm from '../components/UsuarioForm';
import { listarUsuarios } from '../api/usuarios';
import './UsuariosPage.css';

export default function UsuariosPage() {
    const [usuarios, setUsuarios] = useState([]);
    const [mensaje, setMensaje] = useState(null);

    const cargarUsuarios = async () => {
        try {
            const data = await listarUsuarios();
            setUsuarios(data);
        } catch (err) {
            console.error('Error al listar usuarios', err);
        }
    };

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const handleUsuarioCreado = (nuevo) => {
        cargarUsuarios();
        setMensaje(`¡Usuario ${nuevo.nombre} registrado con éxito!`);
        setTimeout(() => setMensaje(null), 4000);
    };

    return (
        <div className="usuarios-page">
            {mensaje && <div className="toast-exito">{mensaje}</div>}

            <section className="card form-card">
                <UsuarioForm onUsuarioCreado={handleUsuarioCreado} />
            </section>

            <section className="card lista-card">
                <h2>Usuarios registrados <span className="badge">{usuarios.length}</span></h2>
                {usuarios.length === 0 ? (
                    <p className="vacio">Aún no hay usuarios registrados. ¡Sé el primero!</p>
                ) : (
                    <ul className="lista-usuarios">
                        {usuarios.map((u) => (
                            <li key={u.id} className="usuario-item">
                                <div className="avatar">{u.nombre.charAt(0).toUpperCase()}</div>
                                <div className="info">
                                    <strong>{u.nombre}</strong>
                                    <span>{u.documento} · {u.email || 'sin email'}</span>
                                </div>
                                <span className={`rol rol-${u.rol.toLowerCase()}`}>{u.rol}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}