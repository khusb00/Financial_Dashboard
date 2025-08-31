"use client"

import useSWR from "swr"
import { KpiTile } from "@/components/kpi-tile"

type Kpis = {
  accountsPayable: { title: string; value: number; delta: number }
  accountsReceivable: { title: string; value: number; delta: number }
  cashOnHand: { title: string; value: number; delta: number }
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function KpiTiles() {
  const { data, error } = useSWR<Kpis>("/data/kpis.json", fetcher)
  if (error) return <div className="text-sm text-red-600">Failed to load KPIs.</div>
  if (!data) return <div className="text-sm text-muted-foreground">Loading KPIs…</div>

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <KpiTile
        title={data.accountsPayable.title}
        value={data.accountsPayable.value}
        delta={data.accountsPayable.delta}
      />
      <KpiTile
        title={data.accountsReceivable.title}
        value={data.accountsReceivable.value}
        delta={data.accountsReceivable.delta}
      />
      <KpiTile title={data.cashOnHand.title} value={data.cashOnHand.value} delta={data.cashOnHand.delta} />
    </section>
  )
}
