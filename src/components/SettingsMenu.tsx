type Props = { onAdd: () => void; onExport: () => void; onImport: (file: File) => void; onReset: () => void }
export default function SettingsMenu({ onAdd, onExport, onImport, onReset }: Props) {
  return <div className="settings"><button className="button secondary" onClick={onAdd}>＋ 添加入口</button><button className="button ghost" onClick={onExport}>导出配置</button><label className="button ghost file-button">导入配置<input type="file" accept="application/json" onChange={e => e.target.files?.[0] && onImport(e.target.files[0])} /></label><button className="button ghost" onClick={onReset}>恢复默认</button></div>
}
