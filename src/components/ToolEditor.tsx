import { useEffect, useState } from 'react'
import { categories, type CatalogItem, type Category } from '../types/catalog'

type Props = { item?: CatalogItem; onSave: (item: CatalogItem) => void; onClose: () => void }
const slug = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-').replace(/^-|-$/g, '')

export default function ToolEditor({ item, onSave, onClose }: Props) {
  const [name, setName] = useState(item?.name ?? '')
  const [url, setUrl] = useState(item?.url ?? '')
  const [category, setCategory] = useState<Category>(item?.category ?? 'Build')
  const [description, setDescription] = useState(item?.description ?? '')
  const [tags, setTags] = useState(item?.tags.join(', ') ?? '')
  const [error, setError] = useState('')
  useEffect(() => { const handler = (event: KeyboardEvent) => event.key === 'Escape' && onClose(); window.addEventListener('keydown', handler); return () => window.removeEventListener('keydown', handler) }, [onClose])
  function submit(event: React.FormEvent) {
    event.preventDefault()
    let parsed: URL
    try { parsed = new URL(url); if (parsed.protocol !== 'https:') throw new Error() } catch { setError('请输入有效的 HTTPS 地址'); return }
    if (!name.trim()) { setError('请填写名称'); return }
    onSave({ id: item?.id ?? `${slug(name)}-${Date.now().toString(36)}`, name: name.trim(), url: parsed.toString(), category, description: description.trim(), tags: tags.split(',').map(tag => tag.trim()).filter(Boolean), icon: item?.icon ?? '↗' })
  }
  return <div className="modal-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && onClose()}><form className="modal" onSubmit={submit} aria-label={item ? '编辑工具' : '添加工具'}>
    <div className="modal-head"><div><span className="eyebrow">CUSTOMIZE</span><h2>{item ? '编辑入口' : '添加入口'}</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="关闭">×</button></div>
    <label>名称<input value={name} onChange={e => setName(e.target.value)} placeholder="例如：我的工具" autoFocus /></label>
    <label>网址<input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://" /></label>
    <div className="form-row"><label>分类<select value={category} onChange={e => setCategory(e.target.value as Category)}>{categories.map(option => <option key={option}>{option}</option>)}</select></label><label>标签<input value={tags} onChange={e => setTags(e.target.value)} placeholder="代码, 写作" /></label></div>
    <label>一句话描述<textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} placeholder="它能帮你做什么？" /></label>
    {error && <p className="form-error">{error}</p>}<div className="modal-actions"><button type="button" className="button secondary" onClick={onClose}>取消</button><button className="button primary">保存入口</button></div>
  </form></div>
}
