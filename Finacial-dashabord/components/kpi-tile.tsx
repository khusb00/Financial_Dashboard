"use client"

import { cn } from "@/lib/utils"

type Props = {
  title: string
  value: number
  delta?: number
}

function formatCurrency(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 })
}

export function KpiTile({ title, value, delta }: Props) {
  const trend = typeof delta === "number" ? (delta >= 0 ? "up" : "down") : undefined

  return (
    <div className="rounded-lg border bg-card text-card-foreground p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {typeof delta === "number" && (
          <span
            aria-label={trend === "up" ? "Improving" : "Declining"}
            className={cn(
              "text-xs font-medium px-2 py-0.5 rounded",
              trend === "up" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700",
            )}
          >
            {delta > 0 ? "+" : ""}
            {delta}%
          </span>
        )}
      </div>
      <p className="mt-3 text-2xl font-semibold">{formatCurrency(value)}</p>
    </div>
  )
}
