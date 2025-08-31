import Link from "next/link"
import { KpiTiles } from "@/components/kpi-tiles"
import { RevenueExpenseChart } from "@/components/revenue-expense-chart"

export default function Page() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-balance text-2xl font-semibold">Finance Dashboard</h1>
          <p className="text-sm text-muted-foreground">SAP Fiori-style KPIs and visualizations</p>
        </div>
        <nav>
          <Link
            href="/transactions"
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            View Transactions
          </Link>
        </nav>
      </header>

      <KpiTiles />

      <section className="mt-6">
        <RevenueExpenseChart />
      </section>

      {/* Secondary tiles (example cashflow or quick links) */}
      <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg border p-4">
          <h3 className="text-sm font-medium text-muted-foreground">Quick Links</h3>
          <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
            <li>
              <Link href="/transactions" className="text-blue-700 underline underline-offset-2">
                AR/AP Transactions
              </Link>
            </li>
            <li>
              <a
                href="https://experience.sap.com/fiori-design-web/"
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 underline underline-offset-2"
              >
                SAP Fiori Design
              </a>
            </li>
          </ul>
        </div>
        <div className="rounded-lg border p-4">
          <h3 className="text-sm font-medium text-muted-foreground">KPI Notes</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            KPIs are computed from mock datasets to simulate S/4HANA finance reports. Values refresh on load.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <h3 className="text-sm font-medium text-muted-foreground">Colors & Style</h3>
          <ul className="mt-2 text-sm text-muted-foreground">
            <li>Primary: Blue</li>
            <li>Neutrals: White, Slate</li>
            <li>Accents: Green (up), Red (down)</li>
          </ul>
        </div>
      </section>
    </section>
  )
}
