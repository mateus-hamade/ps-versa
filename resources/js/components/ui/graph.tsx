import React from "react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip
} from "recharts"

interface SimpleGraphProps {
  data: Array<{ [key: string]: string | number }>
  type?: "line" | "bar"
  dataKey: string
  xKey: string
  height?: number
  color?: string
}

export const Graph: React.FC<SimpleGraphProps> = ({
  data,
  type = "line",
  dataKey,
  xKey,
  height = 300,
  color = "#3b82f6"
}) => {
  const renderChart = () => {
    if (type === "bar") {
      return (
        <BarChart data={data}>
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip />
          <Bar dataKey={dataKey} fill={color} />
        </BarChart>
      )
    }

    return (
      <LineChart data={data}>
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Line 
          type="monotone" 
          dataKey={dataKey} 
          stroke={color} 
          strokeWidth={2}
        />
      </LineChart>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      {renderChart()}
    </ResponsiveContainer>
  )
}

export default Graph
