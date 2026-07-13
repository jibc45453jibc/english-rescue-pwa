import React, { useEffect, useMemo, useState } from 'react'
import { mcqQuestions, unitMeta } from './data/questions'
import { mcqQuestions34 } from './data/questions34'
import { matchingQuestions, passages } from './data/matching'

const QUESTIONS = [...mcqQuestions, ...mcqQuestions34, ...matchingQuestions]
const STORE_KEY = 'english-rescue-progress-v1'

const emptyStore = () => ({ version: 1, records: {}, favorites: [], mastered: [], settings: { unit: 1, type: 'mcq' } })
const loadStore = () => {
  try {
    const value = JSON.parse(localStorage.getItem(STORE_KEY))
    return value?.version === 1 ? value : emptyStore()
  } catch { return emptyStore() }
}

const pct = (value, total) => total ? Math.round(value / total * 100) : 0

function App() {
  const [store, setStore] = useState(loadStore)
  const [view, setView] = useState('home')
  const [unit, setUnit] = useState(store.settings.unit || 1)
  const [type, setType] = useState(store.settings.type || 'mcq')
  const [session, setSession] = useState(null)
  const [installEvent, setInstallEvent] = useState(null)
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => localStorage.setItem(STORE_KEY, JSON.stringify(store)), [store])
  useEffect(() => {
    const onInstall = event => { event.preventDefault(); setInstallEvent(event) }
    const onOnline = () => setOnline(true)
    const onOffline = () => setOnline(false)
    window.addEventListener('beforeinstallprompt', onInstall)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('beforeinstallprompt', onInstall)
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  const records = store.records
  const attempted = Object.values(records).filter(record => record.attempts > 0).length
  const totalAttempts = Object.values(records).reduce((sum, record) => sum + record.attempts, 0)
  const totalCorrect = Object.values(records).reduce((sum, record) => sum + record.correct, 0)
  const wrongIds = QUESTIONS.filter(question => records[question.id]?.wrong && !store.mastered.includes(question.id)).map(question => question.id)

  const saveSettings = (nextUnit, nextType) => {
    setUnit(nextUnit); setType(nextType)
    setStore(current => ({ ...current, settings: { unit: nextUnit, type: nextType } }))
  }

  const updateResult = (question, chosen) => {
    const correct = chosen === question.answer
    setStore(current => {
      const old = current.records[question.id] || { attempts: 0, correct: 0, wrong: false }
      return {
        ...current,
        records: {
          ...current.records,
          [question.id]: {
            attempts: old.attempts + 1,
            correct: old.correct + (correct ? 1 : 0),
            wrong: !correct,
            lastAnswer: chosen,
            lastAt: Date.now(),
          },
        },
      }
    })
    return correct
  }

  const start = (mode, customIds = null) => {
    const list = customIds
      ? customIds.map(id => QUESTIONS.find(question => question.id === id)).filter(Boolean)
      : QUESTIONS.filter(question => question.unit === unit && question.type === type)
    setSession({ mode, questions: list, index: 0, answers: {}, revealed: false, submitted: false })
    setView('quiz')
    window.scrollTo(0, 0)
  }

  const favorite = id => setStore(current => ({
    ...current,
    favorites: current.favorites.includes(id) ? current.favorites.filter(item => item !== id) : [...current.favorites, id],
  }))
  const master = id => setStore(current => ({
    ...current,
    mastered: current.mastered.includes(id) ? current.mastered.filter(item => item !== id) : [...current.mastered, id],
  }))

  const reset = () => {
    if (window.confirm('确定清空全部答题记录、错题和收藏吗？')) {
      const fresh = emptyStore(); setStore(fresh); saveSettings(1, 'mcq'); setView('home')
    }
  }

  const navTo = target => { setView(target); setSession(null); window.scrollTo(0, 0) }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navTo('home')} aria-label="返回首页">
          <span className="brand-mark">E</span><span>期末英语救命包</span>
        </button>
        <div className="status-row">
          <span className={`status-dot ${online ? 'online' : ''}`}>{online ? '在线' : '离线可用'}</span>
          {installEvent && <button className="text-button" onClick={async () => { await installEvent.prompt(); setInstallEvent(null) }}>安装</button>}
        </div>
      </header>

      <main>
        {view === 'home' && <Home unit={unit} type={type} attempted={attempted} total={QUESTIONS.length} totalCorrect={totalCorrect} totalAttempts={totalAttempts} wrongCount={wrongIds.length} onSettings={saveSettings} onStart={start} onNavigate={navTo} />}
        {view === 'quiz' && session && <Quiz session={session} setSession={setSession} updateResult={updateResult} onExit={() => navTo('home')} favorite={favorite} master={master} favorites={store.favorites} mastered={store.mastered} />}
        {view === 'wrong' && <Library title="错题本" subtitle="答错后自动加入；标记掌握后会移出待复习列表。" ids={wrongIds} empty="还没有待复习错题。" onStart={ids => start('practice', ids)} records={records} />}
        {view === 'favorites' && <Library title="收藏" subtitle="把重要题目和解析集中到这里。" ids={store.favorites} empty="还没有收藏题目。" onStart={ids => start('practice', ids)} records={records} />}
        {view === 'stats' && <Stats records={records} mastered={store.mastered} onReset={reset} />}
      </main>

      {view !== 'quiz' && <nav className="bottom-nav" aria-label="主要导航">
        {[['home','首页'],['wrong',`错题 ${wrongIds.length}`],['favorites','收藏'],['stats','统计']].map(([key, label]) => (
          <button key={key} className={view === key ? 'active' : ''} onClick={() => navTo(key)}>{label}</button>
        ))}
      </nav>}
    </div>
  )
}

function Home({ unit, type, attempted, total, totalCorrect, totalAttempts, wrongCount, onSettings, onStart, onNavigate }) {
  const count = QUESTIONS.filter(question => question.unit === unit && question.type === type).length
  return <div className="page home-page">
    <section className="hero">
      <div><h1>四个单元，一次救回来</h1><p>单选、段落匹配、逐词翻译、词性和精解析都已经整理好。</p></div>
      <div className="progress-ring" style={{ '--progress': `${pct(attempted, total) * 3.6}deg` }}><span>{pct(attempted, total)}%</span><small>总进度</small></div>
    </section>

    <section className="stats-strip">
      <div><strong>{attempted}</strong><span>已练题目</span></div>
      <div><strong>{pct(totalCorrect, totalAttempts)}%</strong><span>累计正确率</span></div>
      <button onClick={() => onNavigate('wrong')}><strong>{wrongCount}</strong><span>待复习错题</span></button>
    </section>

    <section className="panel">
      <div className="section-heading"><div><h2>选择题组</h2><p>共 {count} 题，进度自动保存</p></div></div>
      <div className="unit-grid">
        {[1,2,3,4].map(item => <button key={item} className={`unit-card ${unit === item ? 'selected' : ''}`} onClick={() => onSettings(item, type)}>
          <span>UNIT {item}</span><strong>{unitMeta[item].zh}</strong><small>{unitMeta[item].title}</small>
        </button>)}
      </div>
      <div className="segmented">
        <button className={type === 'mcq' ? 'selected' : ''} onClick={() => onSettings(unit, 'mcq')}>单项选择 · 20题</button>
        <button className={type === 'matching' ? 'selected' : ''} onClick={() => onSettings(unit, 'matching')}>段落匹配 · 10题</button>
      </div>
      {type === 'matching' && <PassageIntro unit={unit} compact />}
      <div className="mode-grid">
        <button className="primary-action" onClick={() => onStart('practice')}><span>练习模式</span><small>每题立即显示完整解析</small></button>
        <button className="secondary-action" onClick={() => onStart('exam')}><span>模拟模式</span><small>整组提交后统一判分</small></button>
      </div>
    </section>
  </div>
}

function PassageIntro({ unit, compact = false }) {
  const passage = passages[unit]
  return <details className="passage-intro" open={!compact}>
    <summary><span>文章导读</span><small>{passage.titleZh}</small></summary>
    <div className="passage-content">
      <h3>{passage.title}</h3><p className="title-translation">{passage.titleZh}</p>
      <p>{passage.summary}</p><blockquote>{passage.oneLine}</blockquote>
      <div className="outline-grid">{Object.entries(passage.outlines).map(([letter, text]) => <div key={letter}><b>{letter}</b><span>{text}</span></div>)}</div>
    </div>
  </details>
}

function Quiz({ session, setSession, updateResult, onExit, favorite, master, favorites, mastered }) {
  const question = session.questions[session.index]
  const chosen = session.answers[question.id]
  const isLast = session.index === session.questions.length - 1
  const showExplanation = session.mode === 'practice' ? session.revealed : session.submitted

  const choose = answer => {
    if (session.mode === 'practice' && session.revealed) return
    setSession(current => ({ ...current, answers: { ...current.answers, [question.id]: answer } }))
  }
  const check = () => {
    if (!chosen) return
    updateResult(question, chosen)
    setSession(current => ({ ...current, revealed: true }))
  }
  const next = () => setSession(current => ({ ...current, index: current.index + 1, revealed: false }))
  const previous = () => setSession(current => ({ ...current, index: Math.max(0, current.index - 1), revealed: false }))
  const submitExam = () => {
    if (!window.confirm('确定提交整组答案吗？')) return
    session.questions.forEach(item => updateResult(item, session.answers[item.id] || '未答'))
    setSession(current => ({ ...current, submitted: true, index: 0 }))
  }
  const examCorrect = session.submitted ? session.questions.filter(item => session.answers[item.id] === item.answer).length : 0

  return <div className="quiz-page">
    <div className="quiz-toolbar">
      <button onClick={onExit}>退出</button>
      <div><span>UNIT {question.unit} · {question.type === 'mcq' ? '单选' : '段落匹配'}</span><strong>{session.index + 1} / {session.questions.length}</strong></div>
      <button onClick={() => favorite(question.id)}>{favorites.includes(question.id) ? '已收藏' : '收藏'}</button>
    </div>
    <div className="quiz-progress"><i style={{ width: `${(session.index + 1) / session.questions.length * 100}%` }} /></div>
    {question.type === 'matching' && session.index === 0 && <PassageIntro unit={question.unit} />}
    {session.submitted && <div className="score-banner"><strong>{examCorrect} / {session.questions.length}</strong><span>正确率 {pct(examCorrect, session.questions.length)}%</span></div>}
    <article className="question-card">
      <div className="question-number">第 {question.number} 题</div>
      <h2>{question.prompt}</h2>
      <div className="options-list">
        {(question.type === 'mcq' ? question.options : Object.keys(passages[question.unit].outlines).map(label => ({ label, text: passages[question.unit].outlines[label] }))).map(option => {
          const selected = chosen === option.label
          const state = showExplanation ? option.label === question.answer ? 'correct' : selected ? 'incorrect' : '' : selected ? 'selected' : ''
          return <button key={option.label} className={`option-button ${state}`} onClick={() => choose(option.label)} disabled={showExplanation}>
            <b>{option.label}</b><span>{option.text}</span>
          </button>
        })}
      </div>
      {session.mode === 'practice' && !session.revealed && <button className="submit-button" disabled={!chosen} onClick={check}>确认答案</button>}
      {showExplanation && <Explanation question={question} chosen={chosen} isFavorite={favorites.includes(question.id)} isMastered={mastered.includes(question.id)} onFavorite={() => favorite(question.id)} onMaster={() => master(question.id)} />}
    </article>
    <div className="quiz-footer">
      <button onClick={previous} disabled={session.index === 0}>上一题</button>
      {session.mode === 'exam' && !session.submitted && (isLast ? <button className="primary" onClick={submitExam}>提交整组</button> : <button className="primary" onClick={next}>下一题</button>)}
      {session.mode === 'practice' && session.revealed && (isLast ? <button className="primary" onClick={onExit}>完成本组</button> : <button className="primary" onClick={next}>下一题</button>)}
      {session.submitted && (isLast ? <button className="primary" onClick={onExit}>返回首页</button> : <button className="primary" onClick={next}>查看下一题</button>)}
    </div>
  </div>
}

function Explanation({ question, chosen, isFavorite, isMastered, onFavorite, onMaster }) {
  const correct = chosen === question.answer
  return <section className="explanation">
    <div className={`result ${correct ? 'right' : 'wrong'}`}><strong>{correct ? '回答正确' : `回答错误 · 正确答案 ${question.answer}`}</strong><span>{correct ? '继续保持这个判断方法。' : '这题已自动加入错题本。'}</span></div>
    {question.type === 'mcq' ? <>
      <div className="explain-block"><h3>逐词 / 意群翻译</h3><div className="phrase-list">{question.phrases.map((phrase, index) => <div key={index}><b>{phrase.en}</b><span>{phrase.zh}</span></div>)}</div></div>
      <div className="explain-block"><h3>整句翻译</h3><p>{question.translation}</p></div>
      <div className="explain-block"><h3>选项词性</h3><div className="option-table">{question.options.map(option => <div key={option.label} className={option.label === question.answer ? 'answer-row' : ''}><b>{option.label}. {option.text}</b><code>{option.pos}</code><span>{option.meaning}</span></div>)}</div></div>
      <div className="explain-block clue"><h3>第一眼怎么做</h3><p>{question.clue}</p></div>
      <div className="explain-block"><h3>精解析</h3><p>{question.explanation}</p>{question.memory && <blockquote>{question.memory}</blockquote>}</div>
    </> : <>
      <div className="explain-block"><h3>题目翻译</h3><p>{question.translation}</p></div>
      <div className="explain-block"><h3>定位关键词</h3><div className="chips">{question.keywords.map(word => <span key={word}>{word}</span>)}</div></div>
      <div className="explain-block"><h3>原文定位 · {question.answer} 段</h3><p>{question.evidence}</p></div>
      <div className="explain-block"><h3>同义替换</h3><ul>{question.synonyms.map(item => <li key={item}>{item}</li>)}</ul></div>
    </>}
    <div className="explain-actions"><button onClick={onFavorite}>{isFavorite ? '取消收藏' : '收藏解析'}</button><button onClick={onMaster}>{isMastered ? '取消掌握' : '标记已掌握'}</button></div>
  </section>
}

function Library({ title, subtitle, ids, empty, onStart, records }) {
  const items = ids.map(id => QUESTIONS.find(question => question.id === id)).filter(Boolean)
  const grouped = items.reduce((map, item) => { const key = `UNIT ${item.unit}`; (map[key] ||= []).push(item); return map }, {})
  return <div className="page library-page"><div className="page-title"><h1>{title}</h1><p>{subtitle}</p></div>
    {!items.length ? <div className="empty-state"><strong>{empty}</strong><p>做题记录会自动保存在当前设备。</p></div> : <>
      <button className="primary-action compact" onClick={() => onStart(ids)}><span>开始复习全部 {items.length} 题</span><small>按当前顺序逐题练习</small></button>
      {Object.entries(grouped).map(([group, questions]) => <section className="library-group" key={group}><h2>{group}</h2>{questions.map(question => <button key={question.id} onClick={() => onStart([question.id])}><span>{question.type === 'mcq' ? '单选' : '匹配'} · 第{question.number}题</span><strong>{question.prompt}</strong><small>已作答 {records[question.id]?.attempts || 0} 次</small></button>)}</section>)}
    </>}
  </div>
}

function Stats({ records, mastered, onReset }) {
  const data = [1,2,3,4].map(unit => {
    const ids = QUESTIONS.filter(question => question.unit === unit).map(question => question.id)
    const attempts = ids.reduce((sum, id) => sum + (records[id]?.attempts || 0), 0)
    const correct = ids.reduce((sum, id) => sum + (records[id]?.correct || 0), 0)
    const done = ids.filter(id => records[id]?.attempts).length
    return { unit, attempts, correct, done, total: ids.length }
  })
  return <div className="page stats-page"><div className="page-title"><h1>学习统计</h1><p>所有数据仅保存在当前设备。</p></div>
    <div className="stat-cards">{data.map(item => <section key={item.unit}><span>UNIT {item.unit}</span><strong>{pct(item.correct, item.attempts)}%</strong><p>正确率 · {item.done}/{item.total}题已练</p><div><i style={{ width: `${pct(item.done, item.total)}%` }} /></div></section>)}</div>
    <section className="panel data-panel"><h2>本机数据</h2><p>已掌握 {mastered.length} 题。清空后无法恢复。</p><button className="danger" onClick={onReset}>清空全部学习记录</button></section>
  </div>
}

export default App
