"use client";

import Sidebar from "@/components/Sidebar";
import Card from "@/components/Card";
import ProgressRing from "@/components/ProgressRing";
import MetricBar from "@/components/MetricBar";
import CheckItem from "@/components/CheckItem";
import InspirationCard from "@/components/InspirationCard";
import LinkedInPrompt from "@/components/LinkedInPrompt";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getFormattedDate() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-sand-50/80 backdrop-blur-md border-b border-sand-200 px-6 lg:px-10 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-sand-800">
                {getGreeting()}, Zoie
              </h2>
              <p className="text-sm text-sand-400 mt-0.5">
                {getFormattedDate()}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 text-sm bg-white border border-sand-200 rounded-xl text-sand-600 hover:bg-sand-50 transition-colors">
                + Quick Log
              </button>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-terracotta-300 to-clay-400 flex items-center justify-center text-white text-sm font-semibold">
                Z
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard grid */}
        <div className="px-6 lg:px-10 py-8 space-y-8">
          {/* Top 3 Grounding Metrics */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-400 mb-4">
              Your Daily Pulse
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Woodchuck Sales */}
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-sand-200 p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-sand-400 mb-1">
                  Woodchuck USA
                </p>
                <p className="text-3xl font-bold text-sand-800">$104,256</p>
                <p className="text-sm text-sage-600 mt-1">
                  Sales landed &middot; April 2026
                </p>
                <div className="mt-3 h-1.5 bg-sand-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-terracotta-400 rounded-full transition-all duration-700"
                    style={{ width: "40%" }}
                  />
                </div>
                <p className="text-xs text-sand-400 mt-1.5">
                  40% of $261K April goal &middot; via HubSpot
                </p>
              </div>

              {/* Nature Link Impact */}
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-sand-200 p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-sand-400 mb-1">
                  Nature Link
                </p>
                <p className="text-3xl font-bold text-sand-800">71,172</p>
                <p className="text-sm text-sage-600 mt-1">
                  Impact moments as of March 2026
                </p>
                <div className="mt-3 h-1.5 bg-sand-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sage-500 rounded-full transition-all duration-700"
                    style={{ width: "100%" }}
                  />
                </div>
                <p className="text-xs text-sage-600 font-medium mt-1.5">
                  154% of 46,000 goal (Dec 2027)
                </p>
              </div>

              {/* Morning Check-in */}
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-sand-200 p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-sand-400 mb-1">
                  Morning Rhythm
                </p>
                <p className="text-3xl font-bold text-sand-800">4/5</p>
                <p className="text-sm text-sage-600 mt-1">
                  Morning routines this week
                </p>
                <div className="mt-3 h-1.5 bg-sand-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-clay-400 rounded-full transition-all duration-700"
                    style={{ width: "80%" }}
                  />
                </div>
                <p className="text-xs text-sand-400 mt-1.5">
                  On track for the week
                </p>
              </div>
            </div>
          </section>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Faith & Inspiration */}
            <Card title="Faith & Inspiration" icon="✿" accent="sage">
              <InspirationCard />
              <div className="mt-4 space-y-2.5">
                <CheckItem label="Morning quiet time" />
                <CheckItem label="Journal / blog entry" />
                <CheckItem label="Scripture reading" />
              </div>
            </Card>

            {/* Health & Movement */}
            <Card title="Health & Movement" icon="♡" accent="terracotta">
              <div className="flex items-center gap-6 mb-5">
                <ProgressRing
                  value={3}
                  max={4}
                  label="Workouts"
                  color="#c0714a"
                />
                <div className="flex-1 space-y-3">
                  <MetricBar
                    label="Movement Days"
                    value={3}
                    target={4}
                    color="bg-terracotta-400"
                  />
                  <MetricBar
                    label="Outside Time"
                    value={5}
                    target={7}
                    unit=" days"
                    color="bg-sage-400"
                  />
                </div>
              </div>
              <div className="space-y-2.5">
                <CheckItem label="Movement / workout" />
                <CheckItem label="Red light therapy" />
                <CheckItem label="Outside time (30+ min)" />
              </div>
            </Card>

            {/* Relationships & Intentionality */}
            <Card title="Relationships" icon="◇" accent="clay">
              <div className="space-y-4">
                <div className="bg-clay-50 rounded-xl p-4 border border-clay-200">
                  <p className="text-sm font-medium text-clay-700 mb-2">
                    Today&apos;s intention
                  </p>
                  <p className="text-sand-600 text-sm leading-relaxed">
                    Be curious about Ben&apos;s day. Put the phone down when the
                    girls are around.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <CheckItem label="Asked Ben about his day" />
                  <CheckItem label="Phone-free time with the girls" />
                  <CheckItem label="Quality family moment" />
                </div>
              </div>
            </Card>

            {/* Professional Growth */}
            <Card title="Growth & Learning" icon="△" accent="sage">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-sage-50 rounded-xl p-4 border border-sage-200 text-center">
                    <p className="text-2xl font-bold text-sage-700">3</p>
                    <p className="text-xs text-sage-500 mt-1">
                      LinkedIn posts this month
                    </p>
                  </div>
                  <div className="bg-sage-50 rounded-xl p-4 border border-sage-200 text-center">
                    <p className="text-2xl font-bold text-sage-700">1</p>
                    <p className="text-xs text-sage-500 mt-1">
                      Sales learning session
                    </p>
                  </div>
                </div>
                <div className="space-y-2.5">
                  <CheckItem label="Sales growth reading / course" />
                  <CheckItem label="LinkedIn post or engagement" />
                  <CheckItem label="Email or marketing learning" />
                </div>
                <div className="bg-sand-50 rounded-xl p-3 border border-sand-200">
                  <p className="text-xs text-sand-500 italic">
                    Prompt: What&apos;s one thing you could do today to think
                    bigger about Woodchuck or Nature Link?
                  </p>
                </div>
              </div>
            </Card>

            {/* Finances */}
            <Card title="Finances" icon="○" accent="terracotta">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-terracotta-50 rounded-xl p-4 border border-terracotta-200">
                    <p className="text-xs text-terracotta-500 font-medium mb-1">
                      Savings Goal
                    </p>
                    <p className="text-xl font-bold text-sand-800">$3,240</p>
                    <p className="text-xs text-sand-400">of $10,000</p>
                    <div className="mt-2 h-1.5 bg-sand-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-terracotta-400 rounded-full"
                        style={{ width: "32%" }}
                      />
                    </div>
                  </div>
                  <div className="bg-sage-50 rounded-xl p-4 border border-sage-200">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs text-sage-600 font-medium">
                        Debt Paydown
                      </p>
                      <a
                        href="https://docs.google.com/spreadsheets/d/1NyLFbGlKOy3rjz8WaXMFMI2W1QAENkKiICxCKsnq_gM/edit?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold uppercase tracking-wider bg-sage-500 text-white px-2 py-0.5 rounded-md hover:bg-sage-600 transition-colors"
                      >
                        Link
                      </a>
                    </div>
                    <p className="text-xl font-bold text-sage-700">$82,724</p>
                    <p className="text-xs text-sage-500">of $137,606 paid</p>
                    <div className="mt-2 h-1.5 bg-sage-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-sage-500 rounded-full"
                        style={{ width: "60%" }}
                      />
                    </div>
                    <p className="text-xs text-sage-600 font-medium mt-1">60% complete</p>
                  </div>
                </div>
                <div className="bg-sand-50 rounded-xl p-3 border border-sand-200">
                  <p className="text-xs text-sand-500">
                    Rocket Money sync &middot; Last updated today
                  </p>
                </div>
              </div>
            </Card>

            {/* Content & Social Media */}
            <Card title="Content & Social" icon="▣" accent="clay">
              <div className="space-y-4">
                {/* LinkedIn post prompt with POST button */}
                <LinkedInPrompt />

                {/* Metrics */}
                <div className="space-y-3">
                  <MetricBar
                    label="LinkedIn Posts"
                    value={3}
                    target={8}
                    unit=" posts"
                    color="bg-clay-400"
                  />
                  <MetricBar
                    label="Team Sales Highlight"
                    value={0}
                    target={1}
                    unit=" sent"
                    color="bg-terracotta-400"
                  />
                </div>
                <div className="space-y-2.5">
                  <CheckItem label="Draft or publish LinkedIn post" />
                  <CheckItem label="Engage with network (comment/share)" />
                </div>
                <div className="flex gap-2 text-xs">
                  <span className="bg-clay-100 text-clay-600 px-2.5 py-1 rounded-lg">
                    Monthly: Team sales email
                  </span>
                  <span className="bg-sage-100 text-sage-600 px-2.5 py-1 rounded-lg">
                    Quarterly: Nature Link newsletter
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Bottom section — Home & Rhythm */}
          <Card title="Home & Daily Rhythm" icon="✦" accent="sand">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <p className="text-sm font-medium text-sand-700">
                  Morning Routine
                </p>
                <div className="space-y-2.5">
                  <CheckItem label="Wake before family" />
                  <CheckItem label="Quiet / reflection time" />
                  <CheckItem label="Set daily intention" />
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium text-sand-700">
                  Work Balance
                </p>
                <div className="space-y-2.5">
                  <CheckItem label="Clear top 3 priorities" />
                  <CheckItem label="Step away for lunch" />
                  <CheckItem label="Hard stop / transition" />
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium text-sand-700">
                  Evening Wind-down
                </p>
                <div className="space-y-2.5">
                  <CheckItem label="Phone away by 8pm" />
                  <CheckItem label="Gratitude moment" />
                  <CheckItem label="Prep for tomorrow" />
                </div>
              </div>
            </div>
          </Card>

          {/* Thought prompt footer */}
          <div className="bg-gradient-to-r from-sage-50 via-sand-50 to-terracotta-50 rounded-2xl p-8 border border-sand-200 text-center">
            <p className="text-sand-500 text-xs uppercase tracking-[0.2em] mb-2">
              Daily Prompt
            </p>
            <p className="text-sand-700 text-lg italic leading-relaxed max-w-xl mx-auto">
              What would it look like to lead from rest today instead of
              hustle?
            </p>
          </div>

          {/* Spacer */}
          <div className="h-8" />
        </div>
      </main>
    </div>
  );
}
