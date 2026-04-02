import { useEffect, useMemo, useState } from 'react'
import './App.css'

const lessons = [
  {
    id: 'batna',
    category: 'Negociación',
    level: 'Base',
    readTime: '2 min',
    title: 'BATNA',
    summary:
      'Tu fuerza en una negociación depende mucho menos de tu carisma que de la alternativa real que tienes si no hay acuerdo.',
    whyItMatters:
      'Sin alternativa clara, negocias con ansiedad. Con una alternativa fuerte, puedes decidir mejor y ceder menos.',
    body: [
      'BATNA significa Best Alternative To a Negotiated Agreement. Es la mejor opción disponible si la negociación actual fracasa.',
      'Mucha gente entra en una negociación pensando solo en lo que quiere obtener. El problema es que, cuando la conversación se complica, esa ambición no protege nada. Lo que de verdad protege es saber qué harás si no firmas.',
      'Una BATNA fuerte no garantiza que ganes, pero sí evita que aceptes un mal acuerdo por presión, prisa o miedo a perder la oportunidad.',
    ],
    example:
      'Si un cliente te presiona con honorarios bajos pero tienes otros dos asuntos en fase avanzada, tu margen para plantarte mejora muchísimo.',
    apply:
      'Antes de negociar, escribe tres líneas: cuál es tu alternativa, cuánto vale y en qué punto prefieres levantarte de la mesa.',
    reflection:
      '¿En qué negociación actual estás entrando sin haber definido bien tu alternativa?',
  },
  {
    id: 'unit-economics',
    category: 'Finanzas',
    level: 'Base',
    readTime: '3 min',
    title: 'Unit economics',
    summary:
      'Un negocio puede crecer mucho y seguir destruyendo valor si cada cliente aporta menos de lo que cuesta captarlo y servirlo.',
    whyItMatters:
      'Te obliga a mirar la economía real del negocio, no solo ingresos, hype o volumen.',
    body: [
      'Los unit economics analizan si una unidad básica del negocio —un cliente, un pedido, una suscripción— crea valor o lo quema.',
      'En negocios de suscripción, una pregunta esencial es si el LTV supera con holgura al CAC. En negocios transaccionales, importa mucho el margen después de todos los costes relevantes, no solo el precio de venta.',
      'Si la unidad no funciona, escalar solo multiplica el problema. Y si sí funciona, el crecimiento tiene una base mucho más sana.',
    ],
    example:
      'Una app puede presumir de 10.000 usuarios nuevos al mes, pero si el coste de captación es alto y la retención baja, el crecimiento es engañoso.',
    apply:
      'Pregunta siempre: ¿cuánto me cuesta captar una unidad?, ¿cuánto me deja?, ¿y durante cuánto tiempo?',
    reflection:
      '¿Qué métrica te haría ver en dos minutos si un negocio realmente funciona o solo parece que funciona?',
  },
  {
    id: 'positioning',
    category: 'Estrategia',
    level: 'Base',
    readTime: '2 min',
    title: 'Posicionamiento',
    summary:
      'Posicionarte no es gustarle a todo el mundo. Es ocupar una idea clara en la mente de un tipo concreto de persona.',
    whyItMatters:
      'Cuando el posicionamiento es difuso, el mercado no entiende por qué elegirte y acabas compitiendo por precio.',
    body: [
      'Una marca o producto bien posicionado responde con claridad a tres preguntas: para quién es, qué problema resuelve y por qué es distinto.',
      'El posicionamiento simplifica la decisión. No necesariamente te hace más grande, pero sí más recordable y defendible.',
      'Intentar servir a todos suele producir mensajes blandos, propuestas confusas y ventas más difíciles.',
    ],
    example:
      'No es lo mismo “app para aprender negocios” que “app de microaprendizaje MBA en texto para profesionales ocupados que quieren aprender 5 minutos al día”.',
    apply:
      'Intenta describir tu producto en una sola frase concreta. Si no puedes, probablemente el mercado tampoco lo verá claro.',
    reflection:
      'Si tuvieras que escoger una sola idea que la gente asocie con tu producto, ¿cuál sería?',
  },
  {
    id: 'bottleneck',
    category: 'Operaciones',
    level: 'Base',
    readTime: '2 min',
    title: 'Cuello de botella',
    summary:
      'Un sistema no mejora por optimizarlo todo a la vez, sino por detectar qué parte está frenando el flujo completo.',
    whyItMatters:
      'Te evita dispersarte y te ayuda a enfocar recursos donde de verdad cambia el rendimiento del sistema.',
    body: [
      'En operaciones, el rendimiento global suele venir limitado por el punto más lento o más saturado del proceso.',
      'Optimizar tareas que no son el cuello de botella puede dar sensación de progreso sin generar mejora real.',
      'La lógica correcta es identificar qué restringe el sistema, aliviarlo y volver a medir.',
    ],
    example:
      'Si un despacho capta clientes con facilidad pero tarda demasiado en preparar documentación, el problema no es comercial: es operativo.',
    apply:
      'Mira tu proceso principal y pregúntate dónde se acumulan esperas, retrabajos o decisiones pendientes.',
    reflection:
      '¿Cuál es hoy el punto de fricción que más limita tu avance, aunque no sea el más visible?',
  },
  {
    id: 'incentives',
    category: 'Liderazgo',
    level: 'Base',
    readTime: '3 min',
    title: 'Incentivos',
    summary:
      'La gente responde menos a lo que dices que a lo que realmente premias, toleras o castigas.',
    whyItMatters:
      'Muchos problemas de cultura o ejecución no son de actitud; son de diseño de incentivos.',
    body: [
      'Los incentivos moldean comportamientos. Si mides una cosa pero dices valorar otra, el equipo tenderá a seguir la métrica que afecta su realidad.',
      'Esto no se limita al dinero. También cuentan reconocimiento, autonomía, prestigio, visibilidad, estabilidad o miedo al error.',
      'Una organización madura revisa si los incentivos empujan hacia el resultado deseado o generan conductas perversas.',
    ],
    example:
      'Si premias solo facturación, no te extrañe que se descuide la calidad del servicio o la rentabilidad del asunto.',
    apply:
      'Cuando algo no funciona, revisa primero qué comportamiento está siendo recompensado en la práctica.',
    reflection:
      '¿Qué conducta estás fomentando sin querer por cómo mides o reconoces resultados?',
  },
  {
    id: 'cashflow',
    category: 'Finanzas',
    level: 'Base',
    readTime: '2 min',
    title: 'Flujo de caja',
    summary:
      'El beneficio puede ser una promesa contable; la caja decide si el negocio respira hoy.',
    whyItMatters:
      'Muchos negocios viables en papel se asfixian por cobrar tarde, invertir mal o crecer sin colchón.',
    body: [
      'El flujo de caja mira entradas y salidas reales de dinero. No basta con vender: importa cuándo cobras, cuándo pagas y cuánto capital inmovilizas mientras tanto.',
      'Una empresa rentable puede sufrir si financia demasiado a clientes, acumula stock o asume costes fijos antes de consolidar ingresos.',
      'La caja no sustituye a la estrategia, pero sí impone la realidad operativa.',
    ],
    example:
      'Un negocio B2B que factura bien pero cobra a 90 días puede entrar en tensión si los costes salariales y operativos son mensuales.',
    apply:
      'Mira siempre tres cosas: calendario de cobros, calendario de pagos y colchón disponible.',
    reflection:
      '¿Qué riesgo de caja podría aparecer aunque tus números de facturación parezcan sanos?',
  },
]

const categories = ['Todas', ...new Set(lessons.map((lesson) => lesson.category))]

function App() {
  const [activeTab, setActiveTab] = useState('today')
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [savedIds, setSavedIds] = useState(() => {
    const raw = localStorage.getItem('mba-brief:saved')
    return raw ? JSON.parse(raw) : []
  })
  const [readIds, setReadIds] = useState(() => {
    const raw = localStorage.getItem('mba-brief:read')
    return raw ? JSON.parse(raw) : []
  })
  const [selectedLessonId, setSelectedLessonId] = useState(lessons[0].id)

  useEffect(() => {
    localStorage.setItem('mba-brief:saved', JSON.stringify(savedIds))
  }, [savedIds])

  useEffect(() => {
    localStorage.setItem('mba-brief:read', JSON.stringify(readIds))
  }, [readIds])

  const todayLesson = useMemo(() => {
    const dayIndex = new Date().getDate() % lessons.length
    return lessons[dayIndex]
  }, [])

  const selectedLesson = lessons.find((lesson) => lesson.id === selectedLessonId) || todayLesson

  const filteredLessons =
    selectedCategory === 'Todas'
      ? lessons
      : lessons.filter((lesson) => lesson.category === selectedCategory)

  const savedLessons = lessons.filter((lesson) => savedIds.includes(lesson.id))
  const readLessons = lessons.filter((lesson) => readIds.includes(lesson.id))

  const toggleSaved = (lessonId) => {
    setSavedIds((current) =>
      current.includes(lessonId)
        ? current.filter((id) => id !== lessonId)
        : [...current, lessonId],
    )
  }

  const markRead = (lessonId) => {
    setReadIds((current) => (current.includes(lessonId) ? current : [...current, lessonId]))
  }

  const completionRate = Math.round((readIds.length / lessons.length) * 100)

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">MBA Brief</p>
          <h1>Microlearning MBA en texto, sin ruido.</h1>
          <p className="intro">
            Una primera versión pensada para leer poco, entender bien y volver a lo importante.
          </p>
        </div>

        <nav className="nav-tabs" aria-label="Secciones">
          <button
            className={activeTab === 'today' ? 'active' : ''}
            onClick={() => setActiveTab('today')}
          >
            Hoy
          </button>
          <button
            className={activeTab === 'library' ? 'active' : ''}
            onClick={() => setActiveTab('library')}
          >
            Biblioteca
          </button>
          <button
            className={activeTab === 'saved' ? 'active' : ''}
            onClick={() => setActiveTab('saved')}
          >
            Guardadas
          </button>
          <button
            className={activeTab === 'progress' ? 'active' : ''}
            onClick={() => setActiveTab('progress')}
          >
            Progreso
          </button>
        </nav>

        <section className="panel compact-panel">
          <span className="panel-label">Resumen</span>
          <div className="stats-grid">
            <div>
              <strong>{lessons.length}</strong>
              <span>píldoras</span>
            </div>
            <div>
              <strong>{savedIds.length}</strong>
              <span>guardadas</span>
            </div>
            <div>
              <strong>{readIds.length}</strong>
              <span>leídas</span>
            </div>
            <div>
              <strong>{completionRate}%</strong>
              <span>avance</span>
            </div>
          </div>
        </section>
      </aside>

      <main className="content">
        {activeTab === 'today' && (
          <section className="panel lesson-panel">
            <div className="lesson-header">
              <div>
                <p className="eyebrow">Píldora del día</p>
                <h2>{todayLesson.title}</h2>
              </div>
              <div className="chips">
                <span>{todayLesson.category}</span>
                <span>{todayLesson.readTime}</span>
                <span>{todayLesson.level}</span>
              </div>
            </div>

            <p className="summary">{todayLesson.summary}</p>
            <p className="lesson-label">Por qué importa</p>
            <p>{todayLesson.whyItMatters}</p>

            <div className="lesson-body">
              {todayLesson.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="callout">
              <p className="lesson-label">Ejemplo</p>
              <p>{todayLesson.example}</p>
            </div>

            <div className="callout subtle">
              <p className="lesson-label">Aplicación práctica</p>
              <p>{todayLesson.apply}</p>
            </div>

            <div className="reflection">
              <p className="lesson-label">Pregunta final</p>
              <p>{todayLesson.reflection}</p>
            </div>

            <div className="actions">
              <button onClick={() => markRead(todayLesson.id)}>Marcar como leída</button>
              <button className="secondary" onClick={() => toggleSaved(todayLesson.id)}>
                {savedIds.includes(todayLesson.id) ? 'Quitar de guardadas' : 'Guardar para repasar'}
              </button>
            </div>
          </section>
        )}

        {activeTab === 'library' && (
          <section className="panel library-panel">
            <div className="library-topbar">
              <div>
                <p className="eyebrow">Biblioteca</p>
                <h2>Lecciones disponibles</h2>
              </div>
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="library-layout">
              <div className="lesson-list">
                {filteredLessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    className={`lesson-card ${selectedLesson.id === lesson.id ? 'selected' : ''}`}
                    onClick={() => setSelectedLessonId(lesson.id)}
                  >
                    <div className="lesson-card-top">
                      <span>{lesson.category}</span>
                      <span>{lesson.readTime}</span>
                    </div>
                    <strong>{lesson.title}</strong>
                    <p>{lesson.summary}</p>
                  </button>
                ))}
              </div>

              <article className="lesson-preview">
                <div className="chips">
                  <span>{selectedLesson.category}</span>
                  <span>{selectedLesson.level}</span>
                  {savedIds.includes(selectedLesson.id) && <span>Guardada</span>}
                </div>
                <h3>{selectedLesson.title}</h3>
                <p className="summary">{selectedLesson.summary}</p>
                {selectedLesson.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <div className="callout subtle">
                  <p className="lesson-label">Aplicación práctica</p>
                  <p>{selectedLesson.apply}</p>
                </div>
                <div className="actions">
                  <button onClick={() => markRead(selectedLesson.id)}>Marcar como leída</button>
                  <button className="secondary" onClick={() => toggleSaved(selectedLesson.id)}>
                    {savedIds.includes(selectedLesson.id) ? 'Quitar de guardadas' : 'Guardar'}
                  </button>
                </div>
              </article>
            </div>
          </section>
        )}

        {activeTab === 'saved' && (
          <section className="panel saved-panel">
            <p className="eyebrow">Guardadas</p>
            <h2>Tu banco de repaso</h2>
            {savedLessons.length === 0 ? (
              <p className="empty-state">
                Aún no has guardado ninguna píldora. Cuando lo hagas, aparecerán aquí.
              </p>
            ) : (
              <div className="simple-grid">
                {savedLessons.map((lesson) => (
                  <article key={lesson.id} className="mini-card">
                    <span>{lesson.category}</span>
                    <h3>{lesson.title}</h3>
                    <p>{lesson.summary}</p>
                    <button className="text-button" onClick={() => toggleSaved(lesson.id)}>
                      Quitar
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'progress' && (
          <section className="panel progress-panel">
            <p className="eyebrow">Progreso</p>
            <h2>Cómo va el hábito</h2>

            <div className="progress-hero">
              <div>
                <strong>{completionRate}%</strong>
                <span>completado</span>
              </div>
              <div>
                <strong>{readIds.length}</strong>
                <span>lecciones leídas</span>
              </div>
              <div>
                <strong>{lessons.length - readIds.length}</strong>
                <span>pendientes</span>
              </div>
            </div>

            <div className="progress-bar" aria-hidden="true">
              <span style={{ width: `${completionRate}%` }} />
            </div>

            <div className="simple-grid">
              {readLessons.map((lesson) => (
                <article key={lesson.id} className="mini-card">
                  <span>{lesson.category}</span>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.reflection}</p>
                </article>
              ))}
            </div>

            {readLessons.length === 0 && (
              <p className="empty-state">
                Todavía no has marcado ninguna como leída. En cuanto empieces, aquí verás tu avance.
              </p>
            )}
          </section>
        )}
      </main>
    </div>
  )
}

export default App
