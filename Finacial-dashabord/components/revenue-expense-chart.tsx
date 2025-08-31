"use client"

import useSWR from "swr"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts"

type Point = { month: string; revenue: number; expense: number }

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function RevenueExpenseChart() {
  const { data, error } = useSWR<Point[]>("/data/revenue-expense.json", fetcher)

  if (error) return <div className="text-sm text-red-600">Failed to load chart data.</div>
  if (!data) return <div className="text-sm text-muted-foreground">Loading chart…</div>

  return (
    <div className="rounded-lg border bg-card p-4">
      <h3 className="text-sm font-medium text-muted-foreground">Revenue vs Expense</h3>
      <div className="mt-3 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(val: number) => `$${val.toLocaleString()}`} contentStyle={{ fontSize: 12 }} />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
