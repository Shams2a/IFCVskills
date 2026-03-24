import {
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import type { ScorePoint } from '@/lib/scoring'

interface DataSet {
  label: string
  data: ScorePoint[]
  color: string
}

interface Props {
  datasets: DataSet[]
  height?: number
}

export function RadarChartView({ datasets, height = 400 }: Props) {
  if (datasets.length === 0) return null

  const merged = datasets[0].data.map((point, i) => {
    const entry: Record<string, string | number> = {
      competency: point.competency,
      fullMark: point.fullMark,
    }
    datasets.forEach((ds) => {
      entry[ds.label] = ds.data[i]?.score ?? 0
    })
    return entry
  })

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsRadarChart data={merged} cx="50%" cy="50%" outerRadius="70%">
        <PolarGrid strokeDasharray="3 3" />
        <PolarAngleAxis
          dataKey="competency"
          tick={{ fontSize: 11, fill: '#6b7280' }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 5]}
          tickCount={6}
          tick={{ fontSize: 10 }}
        />
        {datasets.map((ds) => (
          <Radar
            key={ds.label}
            name={ds.label}
            dataKey={ds.label}
            stroke={ds.color}
            fill={ds.color}
            fillOpacity={0.2}
            strokeWidth={2}
          />
        ))}
        {datasets.length > 1 && <Legend />}
      </RechartsRadarChart>
    </ResponsiveContainer>
  )
}
