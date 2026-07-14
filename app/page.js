import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {Card,CardContent} from "@/components/ui/card";


import { FEATURES, STEPS, TESTIMONIALS } from "@/lib/landing";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { AvatarFallback } from "@radix-ui/react-avatar";

export default function Home() {
  return (
    <div className="relative flex flex-col pt-16 overflow-hidden">
      {/* Decorative ambient background mesh */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/4 h-[600px] w-[600px] rounded-full bg-sky-500/15 dark:bg-sky-500/5 blur-[120px]" />
        <div className="absolute top-20 right-1/4 h-[500px] w-[500px] rounded-full bg-indigo-500/15 dark:bg-indigo-500/5 blur-[120px]" />
      </div>

      <section className="mt-16 pb-12 space-y-16 md:space-y-24 px-5">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-8 animate-fade-in-up">

          {/* HERO BADGE */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/5 text-cyan-600 dark:text-cyan-400 text-xs font-semibold tracking-wide uppercase animate-pulse-glow mx-auto">
            <span className="h-2 w-2 rounded-full bg-cyan-500 animate-ping" />
            <span className="h-2 w-2 rounded-full bg-cyan-500 absolute" />
            Split expenses. Simplify life.
          </div>

          {/* TITLE */}
          <h1 className="gradient-title mx-auto max-w-4xl font-extrabold text-5xl md:text-7xl leading-tight tracking-tight">
            The smartest way to split expenses with friends
          </h1>

          {/* DESCRIPTION */}
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl leading-relaxed">
            Track shared expenses, split bills effortlessly, and settle up quickly.
            Never worry about who owes who again.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-sky-400 via-cyan-500 to-indigo-500 hover:opacity-90 text-white font-semibold px-8 py-6 rounded-xl shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:scale-105 cursor-pointer border-none"
            >
              <Link href="/dashboard">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-300 hover:scale-105 px-8 py-6 rounded-xl cursor-pointer"
            >
              <Link href="#how-it-works">See How It Works</Link>
            </Button>
          </div>

          {/* HERO IMAGE */}
          <div className="container mx-auto max-w-5xl overflow-hidden rounded-2xl shadow-2xl border border-slate-200/50 dark:border-slate-800/50 animate-float mt-12">
            <div className="bg-gradient-to-br from-sky-500/20 via-transparent to-indigo-500/20 p-1.5">
              <div className="overflow-hidden rounded-xl bg-white dark:bg-slate-950">
                <Image
                  src="/heroo.jpg"
                  width={1280}
                  height={720}
                  alt="Banner"
                  className="rounded-lg mx-auto w-full object-cover aspect-[16/9] transition-transform duration-700 hover:scale-[1.015]"
                  priority
                />
              </div>
            </div>
          </div>

          {/* ================= FEATURES ================= */}

          <section id="features" className="relative py-24 overflow-hidden rounded-3xl">
            <div className="absolute inset-0 -z-10 bg-slate-50/50 dark:bg-slate-900/30" />
            <div className="container mx-auto px-4 md:px-6 text-center">

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-600 dark:text-cyan-400 text-xs font-semibold tracking-wide uppercase">
                Features
              </div>

              <h2 className="gradient-title mt-4 text-3xl md:text-5xl font-extrabold tracking-tight">
                Everything you need to split expenses
              </h2>

              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-lg">
                Our platform provides all the tools you need to handle shared expenses with ease.
              </p>

              <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map(
                  ({ title, Icon, bg, color, description }) => (
                    <Card
                      key={title}
                      className="group relative flex flex-col items-center space-y-4 p-8 text-center glass-card dark:glass-card-dark border border-slate-200/50 dark:border-slate-800/50 rounded-2xl transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-cyan-500/5 hover:border-cyan-500/30"
                    >
                      <div className={`rounded-2xl p-4 transition-transform duration-300 group-hover:scale-110 ${bg}`}>
                        <Icon className={`h-6 w-6 ${color}`} />
                      </div>

                      <h3 className="text-xl font-bold tracking-tight text-foreground">{title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
                    </Card>
                  )
                )}
              </div>
            </div>
          </section>

          {/* ================= HOW IT WORKS ================= */}

          <section id="how-it-works" className="py-24 relative">
            <div className="container mx-auto px-4 md:px-6 text-center">

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-600 dark:text-cyan-400 text-xs font-semibold tracking-wide uppercase">
                How it works
              </div>

              <h2 className="gradient-title mt-4 text-3xl md:text-5xl font-extrabold tracking-tight">
                Splitting expenses has never been easier
              </h2>

              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-lg">
                Follow these simple steps to start tracking and splitting expenses with friends.
              </p>

              <div className="mx-auto mt-16 grid max-w-5xl gap-12 lg:grid-cols-3 relative">
                {/* Connecting timeline line */}
                <div className="hidden lg:block absolute top-12 left-1/12 right-1/12 h-0.5 bg-gradient-to-r from-sky-500/30 via-cyan-500/30 to-indigo-500/30 -z-10" />

                {STEPS.map(({ label, title, description }) => (  
                  <div
                    key={label}
                    className="group flex flex-col items-center space-y-4 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-100 dark:border-slate-900 shadow-sm transition-all duration-300 hover:shadow-md hover:border-cyan-500/20"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 text-xl font-extrabold text-white shadow-lg shadow-cyan-500/20 transition-transform duration-300 group-hover:scale-110">
                      {label}
                    </div>

                    <h3 className="text-xl font-bold tracking-tight">{title}</h3>

                    <p className="text-muted-foreground text-sm text-center leading-relaxed">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              {/* TESTIMONIALS */}
              <div className="mx-auto mt-24 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3">
                {TESTIMONIALS.map(({quote, name, role, image}) => (
                  <Card 
                    key={name}
                    className="glass-card dark:glass-card-dark border border-slate-200/50 dark:border-slate-800/50 rounded-2xl transition-all duration-300 hover:scale-[1.025] hover:shadow-lg"
                  >
                    <CardContent className="space-y-6 p-8 flex flex-col justify-between h-full text-center">
                      <p className="text-muted-foreground italic text-sm md:text-base leading-relaxed">
                        "{quote}"
                      </p>

                      <div className="flex items-center space-x-4 border-t border-slate-100 dark:border-slate-800/80 pt-4 text-left">
                        <Avatar className="h-10 w-10 border border-cyan-500/20">
                          <AvatarImage src={image} alt={name} className="object-cover"/>
                          <AvatarFallback className="bg-cyan-500/10 text-cyan-600 font-bold flex items-center justify-center h-full w-full">
                            {name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>

                        <div>
                          <p className="text-sm font-bold text-foreground">{name}</p>
                          <p className="text-xs text-muted-foreground">{role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* CTA SECTION */}
          <section className="py-24 relative overflow-hidden rounded-3xl my-12 bg-slate-900 text-white shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-sky-600 via-cyan-600 to-indigo-600 mix-blend-multiply opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15)_0%,transparent_80%)]" />
            <div className="container mx-auto px-4 md:px-6 text-center space-y-8 relative z-10">
              <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl text-white leading-tight">
                Ready to simplify expense sharing?
              </h2>

              <p className="mx-auto max-w-[600px] text-sky-100 md:text-lg leading-relaxed">
                Join Babu Rao, Raju, Shyam, and thousands of other users who have made splitting expenses stress-free.
              </p>

              <Button 
                asChild 
                size="lg" 
                className="bg-white hover:bg-slate-50 text-cyan-800 font-semibold px-8 py-6 rounded-xl shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer border-none"
              >
                <Link href="/dashboard">
                  Get Started Now
                  <ArrowRight className="ml-2 h-5 w-5 text-cyan-800" />
                </Link>
              </Button>
            </div>
          </section>

        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 text-center text-sm text-muted-foreground bg-white dark:bg-slate-950 mt-12">
        Made with 💙. Built with Next.js & Convex.
      </footer>
    </div>
  );
}
