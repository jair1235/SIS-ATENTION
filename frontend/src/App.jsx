import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import UsuariosPage from './pages/UsuariosPage';
import MapaSolicitudesPage from './pages/MapaSolicitudesPage';
import TerremotosPage from './pages/TerremotosPage';
import logo from './assets/logo.png';
import './App.css';

export default function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <header className="header">
                    <div className="header-content">
                        <img src={logo} alt="COLSISMOS" className="logo" />
                        <div>
                            <h1>SIS-ATENTION</h1>
                            <p className="slogan">Informar para salvar</p>
                        </div>
                        <nav className="nav">
                            <Link to="/">Usuarios</Link>
                            <Link to="/mapa">Mapa</Link>
                            <Link to="/terremotos">Terremotos</Link>
                        </nav>
                    </div>
                </header>

                <main className="main">
                    <Routes>
                        <Route path="/" element={<UsuariosPage />} />
                        <Route path="/mapa" element={<MapaSolicitudesPage />} />
                        <Route path="/terremotos" element={<TerremotosPage />} />
                    </Routes>
                </main>

                <footer className="footer">
                    <p>COLSISMOS © 2026 · Informar · Concientizar · Prevenir · Salvar</p>
                </footer>
            </div>
        </BrowserRouter>
    );
}