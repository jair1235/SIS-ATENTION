import { useState } from 'react';
import { crearUsuario } from '../api/usuarios';
import './UsuarioForm.css';

export default function UsuarioForm({ onUsuarioCreado }) {
    const [form, setForm] = useState({
        nombre: '', documento: '', telefono: '', direccion: '',
        email: '', passwordHash: '', rol: 'CIUDADANO',
    });
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCargando(true);
        setError(null);
        try {
            const nuevo = await crearUsuario(form);
            onUsuarioCreado(nuevo);
            setForm({
                nombre: '', documento: '', telefono: '', direccion: '',
                email: '', passwordHash: '', rol: 'CIUDADANO',
            });
        } catch (err) {
            setError(err.response?.data?.message || 'Error al crear el usuario');
        } finally {
            setCargando(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="usuario-form">
            <h2>Registrar usuario</h2>
            <p className="subtitulo">Únete a la red de apoyo ciudadano</p>

            {error && <p className="error">{error}</p>}

            <div className="grid">
                <label>
                    Nombre completo
                    <input name="nombre" value={form.nombre} onChange={handleChange} required />
                </label>
                <label>
                    Documento
                    <input name="documento" value={form.documento} onChange={handleChange} required />
                </label>
                <label>
                    Teléfono
                    <input name="telefono" value={form.telefono} onChange={handleChange} />
                </label>
                <label>
                    Dirección
                    <input name="direccion" value={form.direccion} onChange={handleChange} />
                </label>
                <label className="full">
                    Correo electrónico
                    <input name="email" type="email" value={form.email} onChange={handleChange} />
                </label>
                <label>
                    Contraseña
                    <input name="passwordHash" type="password" value={form.passwordHash} onChange={handleChange} required />
                </label>
                <label>
                    Rol
                    <select name="rol" value={form.rol} onChange={handleChange}>
                        <option value="CIUDADANO">Ciudadano</option>
                        <option value="VOLUNTARIO">Voluntario</option>
                        <option value="FUNCIONARIO">Funcionario</option>
                        <option value="ADMIN">Administrador</option>
                    </select>
                </label>
            </div>

            <button type="submit" disabled={cargando} className="btn-primario">
                {cargando ? 'Guardando...' : 'Registrar usuario'}
            </button>
        </form>
    );
}