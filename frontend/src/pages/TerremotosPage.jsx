import './TerremotosPage.css';

const SECCIONES = [
    { id: 'que-es', titulo: '¿Qué es un terremoto?' },
    { id: 'colombia', titulo: '¿Por qué tiembla en Colombia?' },
    { id: 'medicion', titulo: 'Magnitud e intensidad' },
    { id: 'historia', titulo: 'Terremotos que marcaron a Colombia' },
    { id: 'antes', titulo: 'Antes: prepárate' },
    { id: 'durante', titulo: 'Durante: protégete' },
    { id: 'despues', titulo: 'Después: actúa con calma' },
    { id: 'mitos', titulo: 'Mitos y realidades' },
    { id: 'contactos', titulo: 'Contactos y fuentes' },
];

const ESCALA = [
    ['Menos de 3,0', 'Microsismo', 'Casi nunca se siente; lo registran los instrumentos.'],
    ['3,0 – 3,9', 'Menor', 'Se siente en reposo y en pisos altos; casi nunca causa daños.'],
    ['4,0 – 4,9', 'Ligero', 'Objetos que se mueven y ruidos; daños poco probables.'],
    ['5,0 – 5,9', 'Moderado', 'Puede dañar construcciones débiles o mal construidas.'],
    ['6,0 – 6,9', 'Fuerte', 'Daños importantes en zonas pobladas cercanas al epicentro.'],
    ['7,0 – 7,9', 'Mayor', 'Daños graves en áreas extensas.'],
    ['8,0 o más', 'Gran terremoto', 'Destrucción total cerca del epicentro; puede generar tsunami en la costa.'],
];

const HISTORIA = [
    ['16 nov 1827', 'Huila (Timaná)', '7,1', 'Destruyó Timaná; los deslizamientos represaron el río Suaza durante 55 días.'],
    ['18 may 1875', 'Cúcuta (Norte de Santander)', '6,8', 'Cúcuta y Villa del Rosario quedaron casi destruidas.'],
    ['31 ene 1906', 'Costa Pacífica', '8,8', 'Uno de los mayores del mundo en el siglo XX; generó tsunami de 2 a 5 m.'],
    ['9 feb 1967', 'Huila (Colombia y Campoalegre)', '7,0', 'Cerca de un centenar de muertos y más de 300 heridos.'],
    ['12 dic 1979', 'Costa Pacífica (Tumaco)', '8,1', 'Destruyó viviendas en Tumaco; tsunami en la costa nariñense.'],
    ['31 mar 1983', 'Popayán (Cauca)', '≈ 5,5 – 5,8', 'Sismo moderado pero muy destructivo por la vulnerabilidad de las edificaciones; numerosas víctimas.'],
    ['17–18 oct 1992', 'Murindó (Antioquia)', '6,6 y 7,1', 'Dos sismos seguidos; Murindó quedó totalmente destruido.'],
    ['25 ene 1999', 'Armenia (Quindío)', '6,2', 'Dejó más de mil víctimas y arrasó buena parte del Eje Cafetero.'],
];

export default function TerremotosPage() {
    return (
        <div className="terremotos-page">
            <header className="doc-portada">
                <p className="doc-etiqueta">Guía de preparación · COLSISMOS</p>
                <h1>Terremotos: qué son, por qué ocurren y cómo protegerte</h1>
                <p className="doc-intro">
                    Colombia es un país sísmicamente activo. No podemos predecir cuándo ocurrirá un
                    terremoto, pero sí podemos reducir sus efectos: construir bien, estar informados y
                    saber qué hacer antes, durante y después.
                </p>
                <button className="btn-primario no-print" onClick={() => window.print()}>
                    Imprimir / guardar como PDF
                </button>
            </header>

            <div className="doc-layout">
                <nav className="doc-indice no-print" aria-label="Contenido">
                    <strong>Contenido</strong>
                    <ol>
                        {SECCIONES.map((s) => (
                            <li key={s.id}><a href={`#${s.id}`}>{s.titulo}</a></li>
                        ))}
                    </ol>
                </nav>

                <article className="doc-contenido">
                    <section id="que-es">
                        <h2>¿Qué es un terremoto?</h2>
                        <p>
                            Un terremoto (o sismo) es una vibración del terreno causada por la liberación
                            súbita de energía que se acumulaba en la corteza terrestre. Las placas
                            tectónicas se mueven lentamente y se “traban” entre sí; cuando la roca ya no
                            resiste el esfuerzo, se rompe a lo largo de una falla y la energía viaja en
                            forma de ondas sísmicas.
                        </p>
                        <ul>
                            <li><strong>Hipocentro (foco):</strong> el punto bajo tierra donde empieza la ruptura.</li>
                            <li><strong>Epicentro:</strong> el punto de la superficie justo encima del hipocentro.</li>
                            <li><strong>Profundidad:</strong> un sismo superficial suele sentirse con más fuerza que uno profundo de igual magnitud.</li>
                            <li><strong>Réplicas:</strong> sismos más pequeños que siguen al principal durante horas, días o meses.</li>
                        </ul>
                    </section>

                    <section id="colombia">
                        <h2>¿Por qué tiembla en Colombia?</h2>
                        <p>
                            Colombia está en una de las zonas tectónicas más complejas del planeta, donde
                            interactúan las placas de <strong>Nazca</strong>, <strong>Caribe</strong> y
                            <strong> Suramericana</strong>. Esa interacción explica la actividad sísmica del
                            país y la presencia de la cordillera de los Andes.
                        </p>
                        <ul>
                            <li><strong>Costa Pacífica:</strong> la placa de Nazca se hunde bajo Suramérica (subducción) y puede producir sismos muy grandes y tsunamis, como los de 1906 y 1979.</li>
                            <li><strong>Sistemas de fallas andinas:</strong> fallas activas en las cordilleras (por ejemplo, Romeral, el Borde Llanero o Algeciras) generan sismos superficiales cerca de ciudades.</li>
                            <li><strong>Nido sísmico de Bucaramanga:</strong> una zona de sismicidad intermedia (a decenas de kilómetros de profundidad) con actividad casi permanente.</li>
                        </ul>
                        <p className="nota">
                            La mayor parte de la población colombiana vive en zonas de amenaza sísmica
                            intermedia o alta. Por eso existe el Reglamento Colombiano de Construcción
                            Sismo Resistente (NSR-10): construir y reforzar según la norma salva vidas.
                        </p>
                    </section>

                    <section id="medicion">
                        <h2>Magnitud e intensidad</h2>
                        <p>
                            La <strong>magnitud</strong> mide la energía liberada en el foco y es un único
                            valor por sismo. Hoy se usa la magnitud de momento (Mw). La escala es
                            logarítmica: cada punto de aumento equivale a unas 32 veces más energía.
                        </p>
                        <p>
                            La <strong>intensidad</strong> (escala de Mercalli modificada, de I a XII)
                            describe cómo se sintió y qué daños hubo en un lugar concreto; cambia según la
                            distancia, el tipo de suelo y la calidad de las construcciones.
                        </p>
                        <div className="tabla-scroll">
                            <table>
                                <thead>
                                    <tr><th>Magnitud</th><th>Clase</th><th>Efectos típicos</th></tr>
                                </thead>
                                <tbody>
                                    {ESCALA.map(([mag, clase, efecto]) => (
                                        <tr key={mag}><td>{mag}</td><td>{clase}</td><td>{efecto}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section id="historia">
                        <h2>Terremotos que marcaron a Colombia</h2>
                        <p>
                            La historia sísmica del país muestra que los eventos fuertes se repiten. Esta
                            lista es una selección de algunos de los más conocidos.
                        </p>
                        <div className="tabla-scroll">
                            <table>
                                <thead>
                                    <tr><th>Fecha</th><th>Lugar</th><th>Mw</th><th>Qué pasó</th></tr>
                                </thead>
                                <tbody>
                                    {HISTORIA.map(([fecha, lugar, mag, nota]) => (
                                        <tr key={fecha}><td>{fecha}</td><td>{lugar}</td><td>{mag}</td><td>{nota}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="nota">
                            Las magnitudes pueden variar levemente según la fuente y la época de revisión.
                            Para datos oficiales consulta al Servicio Geológico Colombiano.
                        </p>
                    </section>

                    <section id="antes">
                        <h2>Antes: prepárate</h2>
                        <ul>
                            <li><strong>Plan familiar:</strong> define un punto de encuentro fuera de casa y un contacto fuera de la ciudad que todos puedan llamar.</li>
                            <li><strong>Conoce tu entorno:</strong> identifica las zonas seguras de cada habitación y las rutas de evacuación; aprende a cerrar el gas, el agua y la electricidad.</li>
                            <li><strong>Asegura tu casa:</strong> fija a la pared estantes, nevera y objetos pesados; guarda lo pesado en lugares bajos; no obstruyas puertas ni pasillos.</li>
                            <li><strong>Revisa la estructura:</strong> si tu vivienda es antigua o fue modificada sin diseño, consulta con un ingeniero civil o estructural.</li>
                            <li>
                                <strong>Kit de emergencia</strong> (para al menos 72 horas):
                                <ul>
                                    <li>Agua potable y alimentos no perecederos.</li>
                                    <li>Linterna, radio a pilas, pilas de repuesto y pito.</li>
                                    <li>Botiquín de primeros auxilios y medicamentos de uso diario.</li>
                                    <li>Copias de documentos, efectivo, cargador portátil y números de contacto escritos.</li>
                                </ul>
                            </li>
                            <li><strong>Practica:</strong> participa en los simulacros de tu colegio, universidad o trabajo.</li>
                        </ul>
                    </section>

                    <section id="durante">
                        <h2>Durante: protégete</h2>
                        <div className="destacado">
                            <strong>Agáchate · Cúbrete · Sujétate</strong>
                            <p>
                                Ponte en el suelo, protégete la cabeza y el cuello bajo un mueble resistente
                                (o junto a un muro interior, lejos de ventanas) y sujétate hasta que pare el movimiento.
                            </p>
                        </div>
                        <ul>
                            <li><strong>Mantén la calma</strong> y no corras hacia la salida mientras el suelo se mueve: la mayoría de las lesiones ocurren por caídas de objetos o por salir corriendo.</li>
                            <li><strong>Aléjate</strong> de ventanas, espejos, lámparas y muebles que puedan caer.</li>
                            <li><strong>No uses ascensores.</strong></li>
                            <li><strong>En la cama:</strong> quédate allí y protégete la cabeza con la almohada.</li>
                            <li><strong>Al aire libre:</strong> ve a un lugar despejado, lejos de edificios, postes y cables.</li>
                            <li><strong>En un vehículo:</strong> detente en un lugar abierto, lejos de puentes y postes, y permanece dentro.</li>
                            <li><strong>En la costa:</strong> si el temblor es fuerte o largo, aléjate de la playa hacia terreno alto de inmediato, sin esperar una alerta oficial: puede haber tsunami.</li>
                        </ul>
                    </section>

                    <section id="despues">
                        <h2>Después: actúa con calma</h2>
                        <ol>
                            <li>Revisa si tú y quienes están contigo están heridos; presta primeros auxilios básicos.</li>
                            <li>Espera <strong>réplicas</strong> y protégete de nuevo cada vez que ocurran.</li>
                            <li>Si hueles a gas, ventila, no enciendas fuego ni interruptores y cierra la llave; si es seguro, cierra también el agua y la electricidad.</li>
                            <li>Evacúa con cuidado si el edificio tiene grietas o daños evidentes, y no regreses hasta que lo revise un profesional.</li>
                            <li>Usa mensajes de texto en lugar de llamadas para no saturar las redes; deja las líneas libres para emergencias.</li>
                            <li>Infórmate por radio o canales oficiales y evita compartir rumores.</li>
                            <li>
                                Si necesitas ayuda (agua, alimentos, refugio, primeros auxilios…) o puedes
                                ayudar a otros, usa el <a href="/mapa">Mapa de solicitudes de SIS-ATENTION</a> para
                                registrar tu ubicación y tu necesidad.
                            </li>
                        </ol>
                    </section>

                    <section id="mitos">
                        <h2>Mitos y realidades</h2>
                        <dl>
                            <dt>“Los terremotos se pueden predecir.”</dt>
                            <dd>No. Hoy no es posible anunciar cuándo, dónde y con qué magnitud ocurrirá uno. Lo que sí existe son estudios de amenaza y, en algunos países, sistemas de alerta temprana de segundos.</dd>
                            <dt>“Hay que pararse en el marco de la puerta.”</dt>
                            <dd>Es un consejo de construcciones antiguas. Hoy la recomendación es agacharse, cubrirse y sujetarse bajo un mueble resistente.</dd>
                            <dt>“Los animales o el clima avisan.”</dt>
                            <dd>No hay evidencia científica confiable de que el clima o el comportamiento animal sirvan para predecirlos.</dd>
                            <dt>“Un sismo pequeño libera la energía y evita uno grande.”</dt>
                            <dd>Falso: la energía de un sismo pequeño es mínima frente a la de uno grande. Los sismos pequeños no “descargan” la falla.</dd>
                        </dl>
                    </section>

                    <section id="contactos">
                        <h2>Contactos y fuentes</h2>
                        <div className="tabla-scroll">
                            <table>
                                <thead><tr><th>Servicio</th><th>Línea</th></tr></thead>
                                <tbody>
                                    <tr><td>Línea única de emergencias</td><td>123</td></tr>
                                    <tr><td>Bomberos</td><td>119</td></tr>
                                    <tr><td>Cruz Roja Colombiana</td><td>132</td></tr>
                                    <tr><td>Defensa Civil</td><td>144</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p>Para información oficial y datos de sismos recientes:</p>
                        <ul>
                            <li><a href="https://www.sgc.gov.co" target="_blank" rel="noreferrer">Servicio Geológico Colombiano (SGC)</a></li>
                            <li><a href="https://portal.gestiondelriesgo.gov.co" target="_blank" rel="noreferrer">Unidad Nacional para la Gestión del Riesgo de Desastres (UNGRD)</a></li>
                            <li><a href="https://earthquake.usgs.gov" target="_blank" rel="noreferrer">USGS Earthquake Hazards Program</a></li>
                        </ul>
                        <p className="nota">
                            Contenido informativo elaborado por el equipo de COLSISMOS con fines educativos. No
                            reemplaza las indicaciones de las autoridades de gestión del riesgo.
                        </p>
                    </section>
                </article>
            </div>
        </div>
    );
}
