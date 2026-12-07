"use client";

import { useState } from "react";

export default function TicketForm({
    initialData = {},
    onSubmit,
    loading = false,
    submitLabel = "Create Ticket",
}) {
    const [formData, setFormData] = useState({
        title: initialData.title || "",
        description: initialData.description || "",
        priority: initialData.priority || "Medium",
    });

    const [error, setError] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
            await onSubmit(formData);
        } catch (err) {
            setError(err.message || "Unable to submit ticket.");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
                <div
                    role="alert"
                    className="rounded-lg border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                >
                    {error}
                </div>
            )}

            <div>
                <label
                    htmlFor="ticket-title"
                    className="mb-2 block text-xs font-medium text-slate-300"
                >
                    Ticket Title
                </label>

                <input
                    id="ticket-title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Briefly summarize the issue"
                    minLength={3}
                    maxLength={100}
                    required
                    className="w-full rounded-lg border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
            </div>

            <div>
                <div className="mb-2 flex items-center justify-between">
                    <label
                        htmlFor="ticket-description"
                        className="block text-xs font-medium text-slate-300"
                    >
                        Description
                    </label>
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                        {formData.description.length}/2000
                    </span>
                </div>

                <textarea
                    id="ticket-description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Provide steps to reproduce, expected behavior, or relevant context..."
                    minLength={10}
                    maxLength={2000}
                    rows={5}
                    required
                    className="w-full rounded-lg border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
            </div>

            <div>
                <label
                    htmlFor="ticket-priority"
                    className="mb-2 block text-xs font-medium text-slate-300"
                >
                    Priority Level
                </label>

                <select
                    id="ticket-priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                    <option value="Low" className="bg-[#0E1422] text-slate-100">
                        Low — General inquiry or minor issue
                    </option>
                    <option value="Medium" className="bg-[#0E1422] text-slate-100">
                        Medium — Standard workflow impact
                    </option>
                    <option value="High" className="bg-[#0E1422] text-slate-100">
                        High — Critical blocker or urgent outage
                    </option>
                </select>
            </div>

            <div className="flex items-center justify-end border-t border-slate-800/80 pt-5">
                <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading && (
                        <svg
                            className="h-3.5 w-3.5 animate-spin"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                            />
                        </svg>
                    )}
                    <span>{loading ? "Submitting..." : submitLabel}</span>
                </button>
            </div>
        </form>
    );
}