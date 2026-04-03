import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { gameDays, learningPaths } from './content'

const defaultDayId = gameDays[0].id
const categories = ['Todas', ...new Set(gameDays.map((day) => day.category))]

function App() {
  const [activeTab, setActiveTab] = useState('play')
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [selectedDayId, setSelectedDayId] = useState(defaultDayId)
  const [savedIds, setSavedIds] = useState(() => readJson('mba-brief:saved', []))
  const [completedIds, setCompletedIds] = useState(() => readJson('mba-brief:completed', []))
  const [answers, setAnswers] = useState(() => readJson('mba-brief:answers', {}))

  useEffect(() => {
    localStorage.setItem('mba-brief:saved', JSON.stringify(savedIds))
  }, [savedIds])

  useEffect(() => {
    localStorage.setItem('mba-brief:completed', JSON.stringify(completedIds))
  }, [completedIds])

  useEffect(() => {
    localStorage.setItem('mba-brief:answers', JSON.stringify(answers))
  }, [answers])

  const todayGame = useMemo(() => {
    const dayIndex = new Date().getDate() % gameDays.length
    return gameDays[dayIndex]
  }, [])

  const selectedDay = gameDays.find((day) => day.id === selectedDayId) || todayGame

  const filteredGames =
    selectedCategory === 'Todas'
      ? gameDays
      : gameDays.filter((day) => day.category === selectedCategory)

  const savedGames = gameDays.filter((day) => savedIds.includes(day.id))
  const completedGames = gameDays.filter((day) => completedIds.includes(day.id))

  const answeredToday = answers[todayGame.id]
  const completionRate = Math.round((completedIds.length / gameDays.length) * 100)
  const totalXp = completedGames.reduce((sum, day) => sum + getEarnedXp(day, answers[day.id]), 0)
  const streak = calculateStreak(completedIds)
  const rankingLabel = getRanking(totalXp)
  const unlockedCount = Math.max(1, Math.min(gameDays.length, Math.floor(totalXp / 120) + 1))
  const nextCase = gameDays[Math.min(unlockedCount - 1, gameDays.length - 1)]
  const nextRankXp = getNextRankXp(totalXp)
  const nextUnlockXp = unlockedCount >= gameDays.length ? null : unlockedCount * 120
  const pathProgress = learningPaths.map((path) => {
    const pathGames = gameDays.filter((day) => day.pathId === path.id)
    const completed = pathGames.filter((day) => completedIds.includes(day.id)).length
    return {
      ...path,
      total: pathGames.length,
      completed,
      percent: Math.round((completed / pathGames.length) * 100),
    }
  })
  const campaignStatus = getCampaignStatus(totalXp)

  const challengeResolved = Boolean(answeredToday)
  const isTodayCorrect = answeredToday === todayGame.challenge.correctId

  const handleAnswer = (dayId, answerId) => {
    setAnswers((current) => ({ ...current, [dayId]: answerId }))
    setCompletedIds((current) => (current.includes(dayId) ? current : [...current, dayId]))
  }

  const toggleSaved = (dayId) => {
    setSavedIds((current) =>
      current.includes(dayId) ? current.filter((id) => id !== dayId) : [...current, dayId],
    )
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-block brand-block">
          <p className="eyebrow">MBA Brief</p>
          <h1>El juego diario para pensar como dirección.</h1>
          <p className="intro">
            Una app en español para managers y perfiles de dirección que quieren entrenar criterio,
            estrategia y toma de decisiones con casos reales, retos y aprendizaje exigente.
          </p>
        </div>

        <section className="hero-card">
          <span className="status-pill">Reto diario · nivel MBA</span>
          <h2>{todayGame.title}</h2>
          <p>{todayGame.microLesson}</p>
          <div className="hero-metrics">
            <div>
              <strong>{todayGame.xp} XP</strong>
              <span>si completas hoy</span>
            </div>
            <div>
              <strong>{streak} días</strong>
              <span>de racha actual</span>
            </div>
          </div>
        </section>

        <nav className="nav-tabs" aria-label="Secciones">
          <button className={activeTab === 'play' ? 'active' : ''} onClick={() => setActiveTab('play')}>
            Jugar hoy
          </button>
          <button className={activeTab === 'cases' ? 'active' : ''} onClick={() => setActiveTab('cases')}>
            Casos
          </button>
          <button className={activeTab === 'saved' ? 'active' : ''} onClick={() => setActiveTab('saved')}>
            Guardados
          </button>
          <button className={activeTab === 'paths' ? 'active' : ''} onClick={() => setActiveTab('paths')}>
            Rutas
          </button>
          <button className={activeTab === 'ranking' ? 'active' : ''} onClick={() => setActiveTab('ranking')}>
            Ranking
          </button>
        </nav>

        <section className="panel compact-panel">
          <span className="panel-label">Panel de progreso</span>
          <div className="stats-grid">
            <div>
              <strong>{gameDays.length}</strong>
              <span>casos disponibles</span>
            </div>
            <div>
              <strong>{completedIds.length}</strong>
              <span>retos resueltos</span>
            </div>
            <div>
              <strong>{totalXp}</strong>
              <span>XP acumulada</span>
            </div>
            <div>
              <strong>{unlockedCount}/{gameDays.length}</strong>
              <span>casos desbloqueados</span>
            </div>
          </div>
        </section>
      </aside>

      <main className="content">
        {activeTab === 'play' && (
          <section className="stack-layout">
            <section className="panel intro-panel">
              <div className="section-topbar">
                <div>
                  <p className="eyebrow">Píldora diaria</p>
                  <h2>{todayGame.title}</h2>
                </div>
                <div className="chips">
                  <span>{todayGame.category}</span>
                  <span>{todayGame.readTime}</span>
                  <span>{todayGame.difficulty}</span>
                </div>
              </div>

              <div className="pill-card">
                <p className="lesson-label">Introducción</p>
                <p className="summary">{todayGame.microLesson}</p>
                <p>{todayGame.keyIdea}</p>
              </div>

              <div className="simple-grid two-col-grid">
                <article className="mini-card result-mini-card">
                  <span>Campaña actual</span>
                  <h3>{campaignStatus.title}</h3>
                  <p>{campaignStatus.description}</p>
                </article>
                <article className="mini-card result-mini-card">
                  <span>Siguiente desbloqueo</span>
                  <h3>{nextCase.title}</h3>
                  <p>
                    {nextUnlockXp
                      ? `Te faltan ${Math.max(nextUnlockXp - totalXp, 0)} XP para abrir este siguiente caso.`
                      : 'Ya tienes todo el contenido actual abierto para explorar y completar.'}
                  </p>
                </article>
              </div>
            </section>

            <section className="panel challenge-panel">
              <div className="section-topbar">
                <div>
                  <p className="eyebrow">Reto del día</p>
                  <h2>Toma una decisión</h2>
                </div>
                <div className="challenge-score">
                  <strong>{todayGame.xp} XP</strong>
                  <span>+{todayGame.streakBonus} bonus por racha</span>
                </div>
              </div>

              <p className="challenge-prompt">{todayGame.challenge.prompt}</p>

              <div className="option-grid">
                {todayGame.challenge.options.map((option) => {
                  const isChosen = answeredToday === option.id
                  const reveal = challengeResolved && todayGame.challenge.correctId === option.id
                  return (
                    <button
                      key={option.id}
                      className={`option-card ${isChosen ? 'chosen' : ''} ${reveal ? 'correct' : ''}`}
                      onClick={() => handleAnswer(todayGame.id, option.id)}
                      disabled={challengeResolved}
                    >
                      <span className="option-letter">{option.id.toUpperCase()}</span>
                      <span>{option.label}</span>
                    </button>
                  )
                })}
              </div>

              {challengeResolved && (
                <div className={`result-card ${isTodayCorrect ? 'win' : 'lose'}`}>
                  <p className="lesson-label">Resolución inmediata</p>
                  <h3>
                    {isTodayCorrect
                      ? todayGame.challenge.successTitle
                      : todayGame.challenge.failureTitle}
                  </h3>
                  <p>
                    {todayGame.challenge.options.find((option) => option.id === answeredToday)?.rationale}
                  </p>
                </div>
              )}
            </section>

            <section className="panel resolution-panel">
              <p className="eyebrow">Caso real</p>
              <h2>{todayGame.caseResolution.title}</h2>
              {todayGame.caseResolution.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="source-note">
                <span>Base del caso</span>
                <p>{todayGame.caseResolution.source}</p>
              </div>
            </section>

            <section className="panel deep-dive-panel">
              <p className="eyebrow">Ampliación</p>
              <h2>{todayGame.deepDive.title}</h2>
              {todayGame.deepDive.sections.map((section) => (
                <article key={section.heading} className="deep-section">
                  <h3>{section.heading}</h3>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </article>
              ))}
            </section>
          </section>
        )}

        {activeTab === 'cases' && (
          <section className="panel library-panel">
            <div className="section-topbar library-topbar">
              <div>
                <p className="eyebrow">Biblioteca de casos</p>
                <h2>Entrena con empresas reales</h2>
              </div>
              <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="library-layout">
              <div className="lesson-list">
                {filteredGames.map((day, index) => {
                  const isUnlocked = index < unlockedCount
                  return (
                    <button
                      key={day.id}
                      className={`lesson-card ${selectedDay.id === day.id ? 'selected' : ''} ${!isUnlocked ? 'locked' : ''}`}
                      onClick={() => isUnlocked && setSelectedDayId(day.id)}
                    >
                      <div className="lesson-card-top">
                        <span>{day.category}</span>
                        <span>{isUnlocked ? day.difficulty : 'Bloqueado'}</span>
                      </div>
                      <strong>{day.title}</strong>
                      <p>{isUnlocked ? day.microLesson : 'Sigue avanzando para desbloquear este caso.'}</p>
                    </button>
                  )
                })}
              </div>

              <article className="lesson-preview">
                <div className="chips">
                  <span>{selectedDay.category}</span>
                  <span>{selectedDay.readTime}</span>
                  <span>{selectedDay.xp} XP</span>
                  {savedIds.includes(selectedDay.id) && <span>Guardado</span>}
                </div>
                <h3>{selectedDay.title}</h3>
                <p className="summary">{selectedDay.microLesson}</p>
                <p>{selectedDay.keyIdea}</p>
                <div className="tag-row">
                  {selectedDay.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="callout subtle">
                  <p className="lesson-label">Qué entrenas</p>
                  <p>{selectedDay.scoreboardNote}</p>
                </div>
                <div className="actions">
                  <button onClick={() => setActiveTab('play')}>Ir al reto diario</button>
                  <button className="secondary" onClick={() => toggleSaved(selectedDay.id)}>
                    {savedIds.includes(selectedDay.id) ? 'Quitar de guardados' : 'Guardar caso'}
                  </button>
                </div>
              </article>
            </div>
          </section>
        )}

        {activeTab === 'saved' && (
          <section className="panel saved-panel">
            <p className="eyebrow">Guardados</p>
            <h2>Casos para repasar y reutilizar</h2>
            {savedGames.length === 0 ? (
              <p className="empty-state">
                Todavía no has guardado casos. Guarda los que quieras revisar con más calma.
              </p>
            ) : (
              <div className="simple-grid">
                {savedGames.map((day) => (
                  <article key={day.id} className="mini-card">
                    <span>{day.category}</span>
                    <h3>{day.title}</h3>
                    <p>{day.keyIdea}</p>
                    <button className="text-button" onClick={() => toggleSaved(day.id)}>
                      Quitar
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'paths' && (
          <section className="stack-layout">
            <section className="panel progress-panel">
              <p className="eyebrow">Rutas de aprendizaje</p>
              <h2>Progresión más clara y menos sensación de demo</h2>
              <div className="simple-grid">
                {pathProgress.map((path) => (
                  <article key={path.id} className="mini-card result-mini-card">
                    <span>{path.completed}/{path.total} completados</span>
                    <h3>{path.title}</h3>
                    <p>{path.description}</p>
                    <div className="progress-bar" aria-hidden="true">
                      <span style={{ width: `${path.percent}%` }} />
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="panel progress-panel">
              <p className="eyebrow">Sistema de desbloqueo</p>
              <h2>Más tensión de producto</h2>
              <div className="simple-grid">
                <article className="mini-card result-mini-card">
                  <span>Estado actual</span>
                  <h3>{unlockedCount} casos desbloqueados</h3>
                  <p>
                    Cada 120 XP se desbloquea el siguiente caso. La idea es reforzar retorno y sensación de avance.
                  </p>
                  {nextUnlockXp ? (
                    <strong>Próximo desbloqueo en {Math.max(nextUnlockXp - totalXp, 0)} XP</strong>
                  ) : (
                    <strong>Todo el contenido actual está desbloqueado</strong>
                  )}
                </article>
              </div>
            </section>
          </section>
        )}

        {activeTab === 'ranking' && (
          <section className="stack-layout">
            <section className="panel ranking-hero">
              <p className="eyebrow">Clasificación</p>
              <h2>{rankingLabel}</h2>
              <div className="progress-hero">
                <div>
                  <strong>{totalXp}</strong>
                  <span>XP acumulada</span>
                </div>
                <div>
                  <strong>{streak}</strong>
                  <span>racha actual</span>
                </div>
                <div>
                  <strong>{completedIds.length}</strong>
                  <span>retos completados</span>
                </div>
                <div>
                  <strong>{completionRate}%</strong>
                  <span>campaña completada</span>
                </div>
              </div>
              <div className="progress-bar" aria-hidden="true">
                <span style={{ width: `${completionRate}%` }} />
              </div>
              <div className="simple-grid top-gap">
                <article className="mini-card result-mini-card">
                  <span>Próximo rango</span>
                  <h3>{nextRankXp ? 'Siguiente ascenso disponible' : 'Rango máximo actual'}</h3>
                  <p>
                    {nextRankXp
                      ? `Te faltan ${Math.max(nextRankXp - totalXp, 0)} XP para subir al siguiente rango.`
                      : 'Ya has alcanzado el rango más alto definido en esta versión.'}
                  </p>
                </article>
              </div>
            </section>

            <section className="panel progress-panel">
              <p className="eyebrow">Histórico de resultados</p>
              <h2>Tu campaña de aprendizaje</h2>
              {completedGames.length === 0 ? (
                <p className="empty-state">
                  Aún no has completado retos. Cuando empieces, aquí verás tu historial.
                </p>
              ) : (
                <div className="simple-grid">
                  {completedGames.map((day) => {
                    const isCorrect = answers[day.id] === day.challenge.correctId
                    return (
                      <article key={day.id} className="mini-card result-mini-card">
                        <span>{day.category}</span>
                        <h3>{day.title}</h3>
                        <p>{isCorrect ? 'Resolviste bien el caso.' : 'Caso completado con aprendizaje pendiente.'}</p>
                        <strong>{`+${getEarnedXp(day, answers[day.id])} XP`}</strong>
                      </article>
                    )
                  })}
                </div>
              )}
            </section>
          </section>
        )}
      </main>
    </div>
  )
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function calculateStreak(completedIds) {
  if (completedIds.length === 0) return 0
  return Math.min(completedIds.length, 7)
}

function getEarnedXp(day, answerId) {
  if (!answerId) return 0
  return answerId === day.challenge.correctId ? day.xp : Math.round(day.xp * 0.4)
}

function getRanking(totalXp) {
  if (totalXp >= 550) return 'Director de criterio'
  if (totalXp >= 350) return 'Manager de alto potencial'
  if (totalXp >= 180) return 'Operador estratégico'
  return 'Analista en ascenso'
}

function getNextRankXp(totalXp) {
  if (totalXp < 180) return 180
  if (totalXp < 350) return 350
  if (totalXp < 550) return 550
  return null
}

function getCampaignStatus(totalXp) {
  if (totalXp >= 700) {
    return {
      title: 'Liga directiva avanzada',
      description: 'Ya estás en una fase donde la app puede comportarse más como un gimnasio de criterio que como una simple biblioteca.',
    }
  }

  if (totalXp >= 420) {
    return {
      title: 'Campaña de consolidación',
      description: 'Estás dejando atrás la fase de descubrimiento y entrando en una de profundidad y repetición inteligente.',
    }
  }

  if (totalXp >= 180) {
    return {
      title: 'Campaña de aceleración',
      description: 'Ya hay suficiente base como para que el progreso se note y el sistema empiece a empujar el hábito.',
    }
  }

  return {
    title: 'Campaña de arranque',
    description: 'La prioridad aquí es construir tracción: primeros casos, primeras victorias y sensación clara de avance.',
  }
}

export default App
