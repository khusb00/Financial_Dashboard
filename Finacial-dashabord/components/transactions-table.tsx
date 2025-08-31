"use client"

import type React from "react"
import useSWR from "swr"
import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"

type Txn = {
  id: string
  date: string
  type: "Invoice" | "Payment" | "Bill"
  party: string
  category: "AP" | "AR"
  amount: number
  status: "Open" | "Cleared" | "Overdue"
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function TransactionsTable() {
  const { data, error } = useSWR<Txn[]>("/data/transactions.json", fetcher)
  const [query, setQuery] = useState("")
  const [type, setType] = useState<string>("All")
  const [status, setStatus] = useState<string>("All")
  const [category, setCategory] = useState<string>("All")

  const filtered = useMemo(() => {
    if (!data) return []
    return data
      .filter((t) => (type === "All" ? true : t.type === type))
      .filter((t) => (status === "All" ? true : t.status === status))
      .filter((t) => (category === "All" ? true : t.category === category))
      .filter((t) => {
        const q = query.trim().toLowerCase()
        if (!q) return true
        return (
          t.id.toLowerCase().includes(q) ||
          t.party.toLowerCase().includes(q) ||
          t.type.toLowerCase().includes(q) ||
          t.status.toLowerCase().includes(q)
        )
      })
  }, [data, type, status, category, query])

  if (error) return <div className="text-sm text-red-600">Failed to load transactions.</div>

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          <input
            aria-label="Search"
            placeholder="Search by ID, party, status…"
            className="w-64 rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            aria-label="Type filter"
            className="rounded-md border bg-background px-3 py-2 text-sm"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>All</option>
            <option>Invoice</option>
            <option>Payment</option>
            <option>Bill</option>
          </select>
          <select
            aria-label="Status filter"
            className="rounded-md border bg-background px-3 py-2 text-sm"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>All</option>
            <option>Open</option>
            <option>Cleared</option>
            <option>Overdue</option>
          </select>
          <select
            aria-label="Category filter"
            className="rounded-md border bg-background px-3 py-2 text-sm"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All</option>
            <option>AP</option>
            <option>AR</option>
          </select>
        </div>
        <p className="text-sm text-muted-foreground">{filtered ? filtered.length : 0} results</p>
      </div>

      {!data ? (
        <div className="text-sm text-muted-foreground">Loading transactions…</div>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <table className="min-w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <Th>ID</Th>
                <Th>Date</Th>
                <Th>Type</Th>
                <Th>Party</Th>
                <Th>Category</Th>
                <Th className="text-right">Amount</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="border-b last:border-0">
                  <Td>{t.id}</Td>
                  <Td>{new Date(t.date).toLocaleDateString()}</Td>
                  <Td>{t.type}</Td>
                  <Td>{t.party}</Td>
                  <Td>
                    <span
                      className={cn(
                        "rounded px-2 py-0.5 text-xs font-medium",
                        t.category === "AR" ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-700",
                      )}
                    >
                      {t.category}
                    </span>
                  </Td>
                  <Td className="text-right">
                    {t.amount.toLocaleString(undefined, { style: "currency", currency: "USD" })}
                  </Td>
                  <Td>
                    <StatusPill status={t.status} />
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function Th({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <th scope="col" className={cn("px-3 py-2 text-left text-xs font-medium text-muted-foreground", className)}>
      {children}
    </th>
  )
}
function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("px-3 py-2 align-middle", className)}>{children}</td>
}
function StatusPill({ status }: { status: Txn["status"] }) {
  const map = {
    Open: "bg-amber-100 text-amber-700",
    Cleared: "bg-green-100 text-green-700",
    Overdue: "bg-red-100 text-red-700",
  } as const
  return <span className={cn("rounded px-2 py-0.5 text-xs font-medium", map[status])}>{status}</span>
}
