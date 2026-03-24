const labels = ['Jamais', 'Rarement', 'Parfois', 'Souvent', 'Toujours']

interface Props {
  value: number | null
  onChange: (value: number) => void
}

export function LikertScale({ value, onChange }: Props) {
  return (
    <div className="flex gap-2 justify-center">
      {[0, 1, 2, 3, 4].map((n) => {
        const selected = value === n
        return (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg border-2 transition-all min-w-[80px] ${
              selected
                ? 'border-transparent text-white shadow-md scale-105'
                : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-white'
            }`}
            style={
              selected
                ? { backgroundColor: 'var(--brand-primary, #2563eb)', borderColor: 'var(--brand-primary, #2563eb)' }
                : undefined
            }
          >
            <span className="text-lg font-semibold">{n}</span>
            <span className="text-[10px] leading-tight">{labels[n]}</span>
          </button>
        )
      })}
    </div>
  )
}
