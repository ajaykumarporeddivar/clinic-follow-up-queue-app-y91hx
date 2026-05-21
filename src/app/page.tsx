import Link from 'next/link';
import { Inter } from 'next/font/google';
import {
  ArrowRight,
  ClipboardList,
  LayoutDashboard,
  FileText,
  CheckCircle,
  Lock,
  Star,
  Zap,
  Globe,
  Gauge,
} from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Clinic Follow-up Queue — Streamline client follow-ups',
  description: 'Clinic Follow-up Queue helps wellness clinic operators streamline follow-up tasks, reminders, and client readiness, preventing lost repeat visits and improving patient engagement.',
};

const FEATURES = [
  {
    icon: ClipboardList,
    name: 'Structured Intake & Queue',
    painPoint: 'Turn messy intake into actionable tasks.',
    description: 'Capture client needs, assign priorities, and set due dates with ease, ensuring every follow-up is accounted for from the start.',
    bgColor: 'bg-indigo-100',
    textColor: 'text-indigo-600',
  },
  {
    icon: LayoutDashboard,
    name: 'Smart Priority Dashboard',
    painPoint: 'Know exactly what to do next.',
    description: 'Gain a clear overview of all active follow-ups, quickly identify overdue tasks, and track overall clinic performance at a glance.',
    bgColor: 'bg-emerald-100',
    textColor: 'text-emerald-600',
  },
  {
    icon: FileText,
    name: 'One-Click Client Reports',
    painPoint: 'Prove ROI without manual effort.',
    description: 'Generate professional, shareable reports for clients or internal review, showcasing progress and demonstrating the value of ongoing care.',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-600',
  },
];

const ROADMAP_FEATURES = [
  { name: 'Intake Automation', value: 'Automatically process new client requests.', tier: 'Pro / Enterprise' },
  { name: 'Queue Automation', value: 'Smartly assign and prioritize tasks for your team.', tier: 'Pro / Enterprise' },
  { name: 'Reporting Automation', value: 'Schedule and deliver automated performance reports.', tier: 'Enterprise' },
  { name: 'Staff Productivity Automation', value: 'Optimize team workflows and follow-up efficiency.', tier: 'Pro / Enterprise' },
  { name: 'Team Roles & Permissions', value: 'Define access and responsibilities for clinic staff.', tier: 'Enterprise' },
  { name: 'Real Database & Accounts', value: 'Secure persistence and dedicated workspaces.', tier: 'Enterprise' },
  { name: 'Advanced Account Management', value: 'Comprehensive billing, entitlement, and upgrade flows.', tier: 'Enterprise' },
  { name: 'Advanced Analytics & Reports', value: 'In-depth insights and benchmark comparisons.', tier: 'Enterprise' },
];

export default function LandingPage() {
  return (
    <div className={`${inter.className} antialiased`}>
      {/* Navbar */}
      <nav className="fixed top-12 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-100 py-4">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="size-8 bg-indigo-600 rounded-lg" />
            <span className="text-xl font-bold text-zinc-900">Clinic Follow-up Queue</span>
          </Link>
          <div className="flex items-center space-x-6">
            <a href="#features" className="text-zinc-600 hover:text-zinc-900 transition-colors">Features</a>
            <a href="#pricing" className="text-zinc-600 hover:text-zinc-900 transition-colors">Pricing</a>
            <Link href="/dashboard" className="bg-zinc-900 text-white rounded-lg px-4 py-2 hover:bg-zinc-700 transition-colors flex items-center group">
              Open Dashboard <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24">
        <span className="inline-flex items-center rounded-full bg-indigo-500/20 px-3 py-1 text-sm font-medium text-indigo-300 ring-1 ring-inset ring-indigo-500/50 mb-6">
          AI-Powered Follow-ups
        </span>
        <h1 className="font-black text-5xl md:text-7xl tracking-tight leading-none max-w-4xl">
          Stop losing repeat visits. Automate client follow-ups.
        </h1>
        <p className="text-zinc-400 text-xl mt-4 max-w-2xl">
          Clinic Follow-up Queue transforms messy intake into an organized, prioritized queue, ensuring no client is ever missed again.
        </p>
        <div className="mt-8 flex space-x-4">
          <Link href="/dashboard" className="bg-white text-zinc-900 font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all flex items-center group">
            Start Free Today <ArrowRight className="ml-2 size-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/dashboard" className="border border-zinc-600 text-zinc-300 rounded-xl px-8 py-4 hover:bg-zinc-800 transition-colors flex items-center group">
            See It Live <ArrowRight className="ml-2 size-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Hero Visual (CSS-only UI mockup) */}
        <div className="relative bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6 max-w-4xl mx-auto mt-16 w-full shadow-2xl overflow-hidden">
          <div className="absolute top-4 left-4 flex space-x-2">
            <div className="size-3 rounded-full bg-red-500" />
            <div className="size-3 rounded-full bg-amber-500" />
            <div className="size-3 rounded-full bg-emerald-500" />
          </div>
          <div className="flex items-center justify-between mt-4 pb-4 border-b border-zinc-700">
            <div className="h-6 w-32 bg-zinc-700 rounded-md" />
            <div className="h-6 w-24 bg-zinc-700 rounded-md" />
          </div>
          <div className="grid grid-cols-3 gap-6 mt-6">
            <div className="col-span-2">
              <div className="h-4 bg-zinc-700 w-24 rounded-sm mb-2" />
              <div className="bg-zinc-700/50 rounded-lg p-4 h-64 flex flex-col justify-end space-y-2">
                <div className="flex items-end justify-around h-full">
                  <div className="w-8 bg-emerald-500 rounded-sm h-3/4" />
                  <div className="w-8 bg-indigo-500 rounded-sm h-1/2" />
                  <div className="w-8 bg-emerald-500 rounded-sm h-2/3" />
                  <div className="w-8 bg-indigo-500 rounded-sm h-1/4" />
                  <div className="w-8 bg-emerald-500 rounded-sm h-5/6" />
                  <div className="w-8 bg-indigo-500 rounded-sm h-1/3" />
                  <div className="w-8 bg-emerald-500 rounded-sm h-3/5" />
                </div>
              </div>
            </div>
            <div>
              <div className="h-4 bg-zinc-700 w-20 rounded-sm mb-2" />
              <div className="bg-zinc-700/50 rounded-lg p-4 space-y-3">
                <div className="h-6 bg-zinc-600 rounded-md animate-pulse" />
                <div className="h-6 bg-zinc-600 rounded-md w-5/6" />
                <div className="h-6 bg-zinc-600 rounded-md w-4/5" />
                <div className="h-6 bg-zinc-600 rounded-md w-2/3" />
              </div>
              <div className="h-4 bg-zinc-700 w-16 rounded-sm mt-6 mb-2" />
              <div className="bg-zinc-700/50 rounded-lg p-4">
                <div className="h-8 bg-indigo-500 rounded-md animate-pulse w-full" />
              </div>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            <div className="h-4 bg-zinc-700 rounded-sm w-full" />
            <div className="h-4 bg-zinc-700 rounded-sm w-11/12" />
            <div className="h-4 bg-zinc-700 rounded-sm w-1/2" />
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-zinc-800/30 border-y border-zinc-700/50 py-8">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-around text-center space-y-6 md:space-y-0">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-white">10,000+</span>
            <span className="text-zinc-400 text-sm">Wellness Clients Managed</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-white">99.9%</span>
            <span className="text-zinc-400 text-sm">Uptime Guaranteed</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-white">25%</span>
            <span className="text-zinc-400 text-sm">Increase in Repeat Visits</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-white">4.9★</span>
            <span className="text-zinc-400 text-sm">Clinic Operator Rating</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-24 px-6">
        <div className="container mx-auto">
          <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
            The 3 workflows that eliminate missed follow-ups
          </h2>
          <p className="text-zinc-500 mt-3 text-center max-w-2xl mx-auto text-lg">
            Clinic Follow-up Queue brings clarity and automation to your daily operations, ensuring every client receives the attention they deserve.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature, index) => (
              <div key={index} className="bg-zinc-50 rounded-2xl border border-zinc-100 p-6 hover:shadow-md transition-shadow">
                <div className={`rounded-xl ${feature.bgColor} p-3 inline-flex`}>
                  <feature.icon className={`size-6 ${feature.textColor}`} />
                </div>
                <h3 className="font-bold text-xl text-zinc-900 mt-4">{feature.name}</h3>
                <p className="text-zinc-600 mt-2">{feature.painPoint}</p>
                <p className="text-zinc-500 text-sm mt-3">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locked Roadmap Section */}
      <section className="bg-zinc-950 text-white py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="font-black text-4xl tracking-tight">
            Unlock the full roadmap in one click
          </h2>
          <p className="text-zinc-400 mt-3 max-w-2xl mx-auto text-lg">
            Expand your clinic&apos;s capabilities with advanced automation, team features, and robust data management as you grow.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROADMAP_FEATURES.map((feature, index) => (
              <div key={index} className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 text-left flex flex-col items-start">
                <Lock className="size-6 text-zinc-500 mb-3" />
                <h3 className="font-semibold text-lg text-white">{feature.name}</h3>
                <p className="text-zinc-400 text-sm mt-1 flex-grow">{feature.value}</p>
                <span className="mt-4 text-zinc-500 text-xs inline-flex items-center">
                  <span className="bg-zinc-700 text-zinc-300 px-2 py-0.5 rounded-full mr-2">{feature.tier}</span> Available after upgrade
                </span>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <a href="#pricing" className="bg-indigo-600 text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:bg-indigo-700 transition-colors flex items-center justify-center group max-w-xs mx-auto">
              Unlock full roadmap <ArrowRight className="ml-2 size-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="container mx-auto">
          <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
            How Clinic Follow-up Queue works
          </h2>
          <div className="mt-16 flex flex-col md:flex-row items-center justify-between space-y-12 md:space-y-0 md:space-x-8">
            <div className="flex-1 text-center md:text-left">
              <div className="size-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto md:mx-0 mb-4">1</div>
              <h3 className="font-bold text-xl text-zinc-900">Capture Needs</h3>
              <p className="text-zinc-600 mt-2">Effortlessly input client follow-up requirements from any source into a structured form, ensuring no detail is missed.</p>
            </div>
            <ArrowRight className="size-8 text-zinc-400 hidden md:block" />
            <ArrowDown className="size-8 text-zinc-400 md:hidden" />
            <div className="flex-1 text-center md:text-left">
              <div className="size-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto md:mx-0 mb-4">2</div>
              <h3 className="font-bold text-xl text-zinc-900">Prioritize & Act</h3>
              <p className="text-zinc-600 mt-2">View all tasks in a smart, prioritized dashboard, ensuring your team focuses on the highest-value actions with clear deadlines.</p>
            </div>
            <ArrowRight className="size-8 text-zinc-400 hidden md:block" />
            <ArrowDown className="size-8 text-zinc-400 md:hidden" />
            <div className="flex-1 text-center md:text-left">
              <div className="size-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto md:mx-0 mb-4">3</div>
              <h3 className="font-bold text-xl text-zinc-900">Demonstrate Value</h3>
              <p className="text-zinc-600 mt-2">Generate professional, client-ready reports with one click, proving progress, enhancing trust, and encouraging repeat visits.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-white py-24 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-zinc-900 font-black text-4xl tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-zinc-500 mt-3 max-w-2xl mx-auto text-lg">
            Choose the plan that fits your clinic&apos;s needs, from solo practitioners to growing wellness centers.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Starter Tier */}
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-8 flex flex-col">
              <h3 className="font-bold text-2xl text-zinc-900">Starter</h3>
              <p className="text-zinc-600 mt-2">Perfect for solo practitioners</p>
              <p className="text-5xl font-black text-zinc-900 mt-6">₹0<span className="text-zinc-400 text-lg font-medium">/mo</span></p>
              <p className="text-zinc-600 text-sm mt-2">No credit card required</p>
              <ul className="mt-8 space-y-4 text-left flex-grow">
                <li className="flex items-center text-zinc-600"><CheckCircle className="size-5 text-emerald-500 mr-2" /> 1 clinic location</li>
                <li className="flex items-center text-zinc-600"><CheckCircle className="size-5 text-emerald-500 mr-2" /> Max 5 active clients</li>
                <li className="flex items-center text-zinc-600"><CheckCircle className="size-5 text-emerald-500 mr-2" /> 15 follow-up entries / month</li>
                <li className="flex items-center text-zinc-600"><X className="size-5 text-red-500 mr-2" /> No client reports</li>
              </ul>
              <Link href="/dashboard" className="bg-zinc-100 text-zinc-800 hover:bg-zinc-200 border border-zinc-200 font-medium rounded-lg px-6 py-3 mt-8 block w-full text-center transition-colors">
                Get Started
              </Link>
            </div>

            {/* Pro Tier (Most Popular) */}
            <div className="relative bg-zinc-900 text-white rounded-xl shadow-lg p-8 flex flex-col scale-105 ring-2 ring-indigo-500">
              <span className="absolute top-4 right-4 bg-indigo-500 text-white text-xs font-semibold px-3 py-1 rounded-full">Most Popular</span>
              <h3 className="font-bold text-2xl">Pro</h3>
              <p className="text-zinc-300 mt-2">For growing clinics (1-5 staff)</p>
              <p className="text-5xl font-black mt-6">₹5700<span className="text-zinc-400 text-lg font-medium">/mo</span></p>
              <p className="text-zinc-300 text-sm mt-2">Per location, billed annually</p>
              <ul className="mt-8 space-y-4 text-left flex-grow">
                <li className="flex items-center text-zinc-200"><CheckCircle className="size-5 text-indigo-300 mr-2" /> 1 clinic location</li>
                <li className="flex items-center text-zinc-200"><CheckCircle className="size-5 text-indigo-300 mr-2" /> Unlimited active clients</li>
                <li className="flex items-center text-zinc-200"><CheckCircle className="size-5 text-indigo-300 mr-2" /> Unlimited follow-up entries</li>
                <li className="flex items-center text-zinc-200"><CheckCircle className="size-5 text-indigo-300 mr-2" /> Single user account</li>
                <li className="flex items-center text-zinc-200"><CheckCircle className="size-5 text-indigo-300 mr-2" /> Access to full roadmap <span className="text-xs ml-1">(one-click unlock)</span></li>
              </ul>
              <a href="#pricing" className="bg-white text-zinc-900 hover:bg-zinc-100 font-bold rounded-lg px-6 py-3 mt-8 block w-full text-center transition-colors">
                Unlock Full Roadmap →
              </a>
            </div>

            {/* Enterprise Tier */}
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-8 flex flex-col">
              <h3 className="font-bold text-2xl text-zinc-900">Enterprise</h3>
              <p className="text-zinc-600 mt-2">For multi-location wellness centers</p>
              <p className="text-5xl font-black text-zinc-900 mt-6">Custom</p>
              <p className="text-zinc-400 text-lg font-medium">/mo</p>
              <p className="text-zinc-600 text-sm mt-2">Tailored solutions</p>
              <ul className="mt-8 space-y-4 text-left flex-grow">
                <li className="flex items-center text-zinc-600"><CheckCircle className="size-5 text-emerald-500 mr-2" /> Multi-location support</li>
                <li className="flex items-center text-zinc-600"><CheckCircle className="size-5 text-emerald-500 mr-2" /> Multiple user accounts</li>
                <li className="flex items-center text-zinc-600"><CheckCircle className="size-5 text-emerald-500 mr-2" /> Dedicated support & SLA</li>
                <li className="flex items-center text-zinc-600"><CheckCircle className="size-5 text-emerald-500 mr-2" /> Advanced security & compliance</li>
                <li className="flex items-center text-zinc-600"><CheckCircle className="size-5 text-emerald-500 mr-2" /> Full roadmap access <span className="text-xs ml-1">(one-click unlock)</span></li>
              </ul>
              <a href="mailto:sales@clinicfollowup.com" className="bg-zinc-900 text-white hover:bg-zinc-700 font-medium rounded-lg px-6 py-3 mt-8 block w-full text-center transition-colors">
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="container mx-auto">
          <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
            What clinic operators are saying
          </h2>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-6">