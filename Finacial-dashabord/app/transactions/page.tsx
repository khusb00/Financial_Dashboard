import Link from "next/link"
import { TransactionsTable } from "@/components/transactions-table"

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-balance text-2xl font-semibold">Transactions</h1>
          <p className="text-sm text-muted-foreground">Invoices, payments, and bills with filtering</p>
        </div>
        <nav>
          <Link
            href="/"
            className="rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
          >
            Back to Dashboard
          </Link>
        </nav>
      </header>

      <section className="space-y-4">
        <TransactionsTable />
      </section>
    </main>
  )
}
