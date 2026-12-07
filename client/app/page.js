
"use client";

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { motion } from "motion/react";

const features = [
  {
    title: "Structured Ticket Intake",
    description:
      "Capture actionable bug reports and customer inquiries with standardized priority levels, categories, and context.",
    icon: (
      <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Real-Time Status Lifecycle",
    description:
      "Track every issue from initial triage through resolution with transparent status transitions and audit history.",
    icon: (
      <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Role-Based Admin Control",
    description:
      "Separate customer portals from administrative queues so leads can prioritize, assign, and resolve bottlenecks cleanly.",
    icon: (
      <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const stats = [
  { label: "Total Tickets", value: "24", dot: "bg-slate-400" },
  { label: "Open", value: "08", dot: "bg-amber-400" },
  { label: "In Progress", value: "10", dot: "bg-blue-400" },
  { label: "Resolved", value: "06", dot: "bg-emerald-400" },
];

const sampleTickets = [
  {
    id: "SUP-104",
    title: "SSO SAML callback returning 403 on workspace login",
    priority: "High",
    priorityStyle: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    status: "In Progress",
    statusStyle: "text-blue-400",
  },
  {
    id: "SUP-103",
    title: "Export monthly billing invoices as CSV",
    priority: "Medium",
    priorityStyle: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    status: "Open",
    statusStyle: "text-amber-400",
  },
  {
    id: "SUP-102",
    title: "Update webhook retry timeout threshold",
    priority: "Low",
    priorityStyle: "text-slate-300 bg-slate-500/10 border-slate-500/20",
    status: "Resolved",
    statusStyle: "text-emerald-400",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 selection:bg-blue-500/30">
      <Navbar />

      {/* HERO SECTION — Fits exact viewport below 64px (4rem) navbar */}
      <section className="relative flex min-h-[calc(100svh-4rem)] items-center border-b border-slate-800/80 px-6 py-12 lg:py-0">
        {/* Subtle Engineering Grid Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(#334155 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#090D16]/60 to-[#090D16]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              Issue Tracking & Helpdesk Workspace
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl xl:text-[3.4rem]">
              Support operations,{" "}
              <span className="text-slate-400">
                structured and accountable.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
              Centralize incoming requests, assign clear priorities,
              and track resolution progress from a single interface
              built for focused engineering and support teams.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-500"
              >
                Create Workspace
                <svg
                  className="ml-2 h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-md border border-slate-800 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-700 hover:bg-slate-800/80"
              >
                Sign in to Dashboard
              </Link>
            </div>

            {/* Crisp Metadata Strip */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-800/80 pt-6">
              <div>
                <p className="text-sm font-medium text-white">
                  Role-Based
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  User & admin views
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  Priority Queues
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Triage critical bugs
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  Live Status
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  End-to-end visibility
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Realistic Product UI Preview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0E1422] shadow-2xl shadow-black/50">
              {/* Window Chrome Header */}
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#0B101B] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="ml-2 font-mono text-xs text-slate-500">
                    supportdesk / workspace / tickets
                  </span>
                </div>
                <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                  Live View
                </span>
              </div>

              <div className="p-5 sm:p-6">
                {/* Metrics Bar */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-slate-800/90 bg-[#121929] p-3.5"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${stat.dot}`}
                        />
                        <span className="text-xs text-slate-400">
                          {stat.label}
                        </span>
                      </div>
                      <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-white">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Resolution Distribution Bar */}
                <div className="mt-4 rounded-lg border border-slate-800/90 bg-[#121929] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-300">
                      Queue Distribution
                    </span>
                    <span className="font-mono text-slate-500">
                      24 active records
                    </span>
                  </div>
                  <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      style={{ width: "33%" }}
                      className="bg-amber-400"
                    />
                    <div
                      style={{ width: "42%" }}
                      className="bg-blue-500"
                    />
                    <div
                      style={{ width: "25%" }}
                      className="bg-emerald-400"
                    />
                  </div>
                </div>

                {/* Realistic Ticket Queue List */}
                <div className="mt-4 overflow-hidden rounded-lg border border-slate-800/90 bg-[#121929]">
                  <div className="border-b border-slate-800/80 px-4 py-2.5 text-xs font-medium text-slate-400">
                    Recent Queue Activity
                  </div>
                  <div className="divide-y divide-slate-800/70">
                    {sampleTickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className="flex items-center justify-between gap-4 px-4 py-3 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="font-mono text-slate-500">
                            {ticket.id}
                          </span>
                          <span className="truncate font-medium text-slate-200">
                            {ticket.title}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2.5">
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[11px] font-medium ${ticket.priorityStyle}`}
                          >
                            {ticket.priority}
                          </span>
                          <span
                            className={`hidden font-medium sm:inline ${ticket.statusStyle}`}
                          >
                            {ticket.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="border-b border-slate-800/80 bg-[#0B101B] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
              Core Capabilities
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Built for clarity across every support tier.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Eliminate scattered threads and untracked requests
              with a deterministic ticketing workflow.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-800 bg-[#0E1422] p-6 transition-colors hover:border-slate-700"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900">
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-xl border border-slate-800 bg-[#0E1422] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Ready to organize your support queue?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
              Create an account to start logging, triaging, and
              resolving tickets in minutes.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/register"
              className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-200"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="rounded-md border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-[#090D16] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 SupportDesk. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-slate-300">
              Sign In
            </Link>
            <Link href="/register" className="hover:text-slate-300">
              Create Account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}