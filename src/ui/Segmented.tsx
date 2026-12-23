type Props<T extends string> = { title: string; hint: string; value: T; options: [T, string][]; onChange: (value: T) => void }

export default function Segmented<T extends string>({ title, hint, value, options, onChange }: Props<T>) {
  return <div className="settings-row"><div><strong>{title}</strong><span>{hint}</span></div><div className="segmented">{options.map(([option, label]) => <button key={option} className={value === option ? 'selected' : ''} aria-pressed={value === option} onClick={() => onChange(option)}>{label}</button>)}</div></div>
}
