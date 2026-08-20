import { useEffect, useMemo, useState } from 'react'
import { catalog } from './data/catalog'
import { mergeCatalog } from './lib/mergeCatalog'
import { useLocalOverrides } from './hooks/useLocalOverrides'
import ToolEditor from './components/ToolEditor'
import SettingsMenu from './components/SettingsMenu'
import OrbitMark from './components/OrbitMark'
import type { CatalogItem, Category } from './types/catalog'

function App() {
  const state = useLocalOverrides()
  const [now, setNow] = useState(() => new Date())
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | 'All'>('All')
  const [editing, setEditing] = useState<CatalogItem | undefined>()
  const [showEditor, setShowEditor] = useState(false)
  const merged = useMemo(() => mergeCatalog(catalog, state.overrides), [state.overrides])
  const filtered = useMemo(() => merged.items.filter(item => (category === 'All' || item.category === category) && [item.name, item.description, item.category, ...item.tags].join(' ').toLowerCase().includes(query.toLowerCase())), [merged.items, query, category])
  const categories = [...new Set(merged.items.map(item => item.category))] as Category[]
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local time'
  const localTime = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const customIds = new Set(state.overrides.custom.map(item => item.id))
  function openEditor(item?: CatalogItem) { setEditing(item); setShowEditor(true) }
  function save(item: CatalogItem) { if (customIds.has(item.id)) state.updateCustom(item); else state.addCustom(item); setShowEditor(false) }
  function move(item: CatalogItem, direction: -1 | 1) { const ids = merged.items.map(current => current.id); const index = ids.indexOf(item.id); const next = index + direction; if (index < 0 || next < 0 || next >= ids.length) return; [ids[index], ids[next]] = [ids[next], ids[index]]; state.setOrder(ids) }
  function exportConfig() { const blob = new Blob([state.exportData()], { type: 'application/json' }); const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'orbit-nav-config.json'; anchor.click(); URL.revokeObjectURL(url) }
  async function importConfig(file: File) { const ok = state.importData(await file.text()); if (!ok) alert('配置文件格式不正确') }
  function reset() { if (confirm('确定恢复默认入口吗？你的自定义入口和隐藏设置会被清除。')) state.resetAll() }
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="/" aria-label="Orbit Nav 首页"><OrbitMark /><span>Orbit <em>Nav</em></span><small className="brand-cn">轨迹</small></a><span className="status-pill"><i /> Local-first workspace</span><SettingsMenu onAdd={() => openEditor()} onExport={exportConfig} onImport={importConfig} onReset={reset} /></header>
    <main>
      <section className="hero"><div className="hero-copy"><OrbitMark className="hero-identity-mark" /><div><span className="eyebrow">YOUR CREATOR ORBIT · 08.20</span><h1>Good morning, <span>builder.</span></h1><p>把今天要做的事，放在一个顺手的轨道上。</p></div></div><div className="hero-meta"><div className="clock-card"><span>LOCAL TIME</span><time dateTime={now.toISOString()} role="timer" aria-label="当前本地时间">{localTime}</time><small>{timeZone}</small></div><div className="hero-lockup"><OrbitMark className="hero-mark" /><span>轨迹</span></div><span>18 curated tools</span><span>·</span><span>Local & private</span></div></section>
      <section className="search-panel"><div className="search-wrap"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索工具、书签和灵感…" aria-label="搜索工具、书签和灵感" /><kbd>⌘ K</kbd></div></section>
      <section className="tool-section"><div className="section-head"><div><span className="eyebrow">QUICK ACCESS</span><h2>工具轨道</h2></div><span className="count">{filtered.length} 个入口</span></div><nav className="tabs" aria-label="工具分类"><button className={category === 'All' ? 'active' : ''} onClick={() => setCategory('All')} aria-pressed={category === 'All'}>全部</button>{categories.map(option => <button key={option} className={category === option ? 'active' : ''} onClick={() => setCategory(option)} aria-pressed={category === option}>{option}</button>)}</nav>
        {filtered.length ? <div className="tool-grid">{filtered.map((item, index) => <article className="tool-card" key={item.id}><button className="tool-main" onClick={() => window.open(item.url, '_blank', 'noopener,noreferrer')} aria-label={`打开 ${item.name}`}><span className="tool-icon">{item.icon}</span><span className="tool-copy"><strong>{item.name}</strong><small>{item.description}</small><span className="tool-tags">{item.tags.slice(0, 2).map(tag => <i key={tag}>{tag}</i>)}</span></span><span className="arrow">↗</span></button><div className="card-actions"><button onClick={() => move(item, -1)} disabled={index === 0} aria-label="上移">↑</button><button onClick={() => move(item, 1)} disabled={index === filtered.length - 1} aria-label="下移">↓</button>{customIds.has(item.id) ? <><button onClick={() => openEditor(item)} aria-label="编辑">✎</button><button onClick={() => state.deleteCustom(item.id)} aria-label="删除">×</button></> : <button onClick={() => state.hideDefault(item.id)} aria-label="隐藏">−</button>}</div></article>)}</div> : <div className="empty"><span>⌕</span><h3>没有找到匹配入口</h3><p>换个关键词，或清除当前筛选。</p><button className="button secondary" onClick={() => { setQuery(''); setCategory('All') }}>清除筛选</button></div>}
      </section>
    </main><footer><span>Orbit Nav · Your tools, your flow.</span><span>配置仅保存在当前浏览器</span></footer>
    {showEditor && <ToolEditor item={editing} onSave={save} onClose={() => setShowEditor(false)} />}
  </div>
}
export default App
