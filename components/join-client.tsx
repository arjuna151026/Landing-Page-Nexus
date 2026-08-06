"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Sparkles } from "lucide-react";
import { SiDiscord, SiGoogle, SiInstagram } from "react-icons/si";
import type { Dictionary } from "@/lib/dictionary";

const PROVIDER_ICONS: Record<string, React.ElementType> = {
    Google: SiGoogle,
    Discord: SiDiscord,
    Instagram: SiInstagram,
};

interface JoinClientProps {
    dict: Dictionary;
    locale: string;
}

export default function JoinClient({ dict, locale }: JoinClientProps) {
    const { join } = dict;
    const [showPassword, setShowPassword] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Demo-only handler: wire this to your real auth/API before going live.
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-surface-soft px-4 py-10 sm:px-6">
            <div className="w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-glow sm:grid sm:grid-cols-2">
                {/* Left gradient panel — mirrors the reference visual */}
                <div className="relative hidden min-h-[560px] flex-col justify-between bg-aurora-hero p-8 text-white sm:flex">
                    <Link
                        href={`/${locale}`}
                        className="flex w-fit items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        {join.backHome}
                    </Link>

                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur">
                        <Sparkles className="h-5 w-5" strokeWidth={2.5} />
                    </span>

                    <div>
                        <p className="text-sm text-white/70">{join.panelTagline}</p>
                        <p className="mt-2 text-2xl font-extrabold leading-snug">
                            {join.panelHeadline}
                        </p>
                    </div>
                </div>

                {/* Right form panel */}
                <div className="flex flex-col justify-center p-8 sm:p-10">
                    <Link
                        href={`/${locale}`}
                        className="mb-6 flex w-fit items-center gap-2 text-sm font-medium text-ink/50 transition-colors hover:text-primary sm:hidden"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        {join.backHome}
                    </Link>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
                        <Sparkles className="h-4 w-4" strokeWidth={2.5} />
                    </span>

                    <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                        {join.title}
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">
                        {join.subtitle}
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
                        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink/70">
                            {join.form.nameLabel}
                            <input
                                required
                                type="text"
                                placeholder={join.form.namePlaceholder}
                                className="rounded-xl border border-ink/10 bg-surface px-4 py-2.5 text-sm font-normal text-ink outline-none transition-colors focus:border-primary"
                            />
                        </label>

                        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink/70">
                            {join.form.emailLabel}
                            <input
                                required
                                type="email"
                                placeholder={join.form.emailPlaceholder}
                                className="rounded-xl border border-ink/10 bg-surface px-4 py-2.5 text-sm font-normal text-ink outline-none transition-colors focus:border-primary"
                            />
                        </label>

                        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink/70">
                            {join.form.passwordLabel}
                            <span className="relative">
                                <input
                                    required
                                    minLength={8}
                                    type={showPassword ? "text" : "password"}
                                    placeholder={join.form.passwordPlaceholder}
                                    className="w-full rounded-xl border border-ink/10 bg-surface px-4 py-2.5 pr-11 text-sm font-normal text-ink outline-none transition-colors focus:border-primary"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 transition-colors hover:text-primary"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </span>
                        </label>

                        <button
                            type="submit"
                            className="mt-2 w-full rounded-full bg-primary py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 hover:bg-primary-dark"
                        >
                            {join.form.submit}
                        </button>

                        {submitted && (
                            <p role="status" className="text-center text-sm font-medium text-emerald-600">
                                {join.successMessage}
                            </p>
                        )}
                    </form>

                    <div className="my-6 flex items-center gap-3">
                        <span className="h-px flex-1 bg-ink/10" />
                        <span className="text-xs font-medium text-ink/40">{join.dividerText}</span>
                        <span className="h-px flex-1 bg-ink/10" />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        {join.providers.map((provider: string) => {
                            const Icon = PROVIDER_ICONS[provider];
                            return (
                                <button
                                    key={provider}
                                    type="button"
                                    title={provider}
                                    className="flex items-center justify-center rounded-xl border border-ink/10 bg-surface py-2.5 text-ink/60 transition-colors hover:border-primary/30 hover:text-primary"
                                >
                                    {Icon && <Icon className="h-4 w-4" />}
                                </button>
                            );
                        })}
                    </div>

                    <p className="mt-6 text-center text-sm text-ink/60">
                        {join.alreadyHaveAccount}{" "}
                        <Link href={`/${locale}`} className="font-semibold text-primary hover:underline">
                            {join.signIn}
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
}