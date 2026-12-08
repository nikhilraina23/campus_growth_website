import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Brain,
  Briefcase,
  CheckCircle2,
  Clock,
  Cpu,
  FolderGit2,
  Gift,
  GraduationCap,
  HelpCircle,
  Laptop,
  MessageSquare,
  QrCode,
  Rocket,
  Share2,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

const curriculumItems = [
  {
    icon: Brain,
    title: 'AI Fundamentals & Concepts',
    desc: 'Understand how modern AI models work and where to apply them effectively.',
  },
  {
    icon: Wrench,
    title: 'Environment Setup',
    desc: 'Configure your developer workspace and API keys in just a few minutes.',
  },
  {
    icon: Bot,
    title: 'Build a Real AI App',
    desc: 'Write clean, practical code to power a working AI assistant from scratch.',
  },
  {
    icon: Rocket,
    title: 'Live Deployment',
    desc: 'Ship your project online so you can demo it to recruiters and peers.',
  },
  {
    icon: ShieldCheck,
    title: 'AI Best Practices',
    desc: 'Learn prompting patterns, error handling, and responsible AI guardrails.',
  },
  {
    icon: BookOpen,
    title: 'Continued Learning Path',
    desc: 'Walk away with curated templates, roadmaps, and next-step project ideas.',
  },
];

const audienceItems = [
  {
    icon: GraduationCap,
    title: 'Final Year Students',
    desc: 'Engineering students looking to add a standout practical AI project to their portfolio.',
  },
  {
    icon: Zap,
    title: 'Complete Beginners',
    desc: 'Students with little to no prior AI experience who want a clear, guided entry point.',
  },
  {
    icon: Briefcase,
    title: 'Career Starters',
    desc: 'Aspiring developers preparing for campus placements, hackathons, and tech interviews.',
  },
];

const benefitItems = [
  { icon: Laptop, label: 'Hands-on practical coding experience' },
  { icon: Award, label: 'Verified certificate of completion' },
  { icon: FolderGit2, label: 'Resume-ready AI project portfolio' },
  { icon: Users, label: 'Peer networking across campuses' },
  { icon: MessageSquare, label: 'Live Q&A with industry mentors' },
  { icon: BookOpen, label: 'Full access to starter code & guides' },
];

const faqs = [
  {
    q: 'Is this workshop really free?',
    a: 'Yes! This workshop is completely free for all registered students.',
  },
  {
    q: 'Do I need prior programming experience?',
    a: 'Basic familiarity with programming helps, but is not required. We guide you step by step.',
  },
  {
    q: 'What will I need to participate?',
    a: 'Just a laptop with an internet connection. All tools and starter resources are provided.',
  },
  {
    q: 'Will I get a certificate?',
    a: 'Yes, all participants who complete the workshop receive a completion certificate.',
  },
];

export default function WorkshopPage() {
  return (
    <div className="min-h-screen bg-background text-text">
      {/* Top Navbar */}
      <header className="bg-white/95 backdrop-blur border-b border-border sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-9 w-auto" />
            <span className="hidden sm:inline-block h-5 w-px bg-border" />
            <span className="hidden sm:inline-block text-sm font-semibold text-muted-text">
              CampusGrowth
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-text">
            <a href="#about" className="hover:text-primary-600 transition-colors">
              About
            </a>
            <a href="#curriculum" className="hover:text-primary-600 transition-colors">
              Curriculum
            </a>
            <a href="#audience" className="hover:text-primary-600 transition-colors">
              Who Should Attend
            </a>
            <a href="#faq" className="hover:text-primary-600 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-muted-text hover:text-text px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Login
            </Link>
            <Link to="/register" className="btn btn-primary text-sm inline-flex items-center gap-1.5 shadow-sm">
              <Sparkles className="h-4 w-4" />
              Register Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2E28] via-primary-900 to-[#072947] text-white py-16 lg:py-24 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-primary-200 text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4 text-primary-300" />
              Free 60-Minute Hands-On AI Workshop
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-5">
              Build Your First AI Project in{' '}
              <span className="text-primary-300">60 Minutes</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 mb-7 leading-relaxed">
              Your first step into practical AI development. Go from zero to a deployed,
              portfolio-ready AI application—even as a beginner.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8 text-sm text-gray-200">
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                <Clock className="h-4 w-4 text-primary-300" />
                60 Mins Live
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                <Award className="h-4 w-4 text-primary-300" />
                Verified Certificate
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                <Laptop className="h-4 w-4 text-primary-300" />
                Beginner Friendly
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-400 text-white px-7 py-3.5 rounded-xl font-semibold text-base shadow-lg shadow-primary-900/40 transition-all"
              >
                Register for Free
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#about"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3.5 rounded-xl font-medium text-base transition-all"
              >
                Explore Curriculum
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#072947]/50">
              <img
                src="/images/hero-ai-workshop.jpg"
                alt="Students collaborating on AI projects in a 3D isometric workshop illustration"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 justify-between items-center bg-[#072947]/80 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1.5 text-primary-200 font-medium">
                  <Cpu className="h-4 w-4 text-primary-400" />
                  Practical AI Architecture
                </span>
                <span className="inline-flex items-center gap-1.5 text-gray-200">
                  <Users className="h-4 w-4 text-primary-400" />
                  Built for Engineering Campuses
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Bar */}
      <section className="py-8 px-4 bg-white border-b border-border">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Clock, title: '60 Minutes', sub: 'Focused live session' },
            { icon: Terminal, title: '1 Real AI App', sub: 'Built & deployed live' },
            { icon: Award, title: 'Certificate', sub: 'Shareable credential' },
            { icon: Gift, title: '100% Free', sub: 'Zero registration fee' },
          ].map((stat, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border">
              <div className="p-2.5 rounded-lg bg-primary-50 text-primary-600 shrink-0">
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm sm:text-base text-text">{stat.title}</p>
                <p className="text-xs sm:text-sm text-muted-text">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About This Workshop */}
      <section id="about" className="py-16 lg:py-20 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-border p-3 shadow-md">
              <img
                src="/images/ai-project-build.jpg"
                alt="Illustration of building an AI application with modular blocks and launching it"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full mb-3">
                <Brain className="h-3.5 w-3.5" />
                About This Workshop
              </span>
              <h2 className="text-3xl font-bold mb-4">
                Designed for Students Ready to Build, Not Just Watch
              </h2>
              <p className="text-lg text-muted-text leading-relaxed">
                This hands-on session is tailored for engineering students who want to kickstart
                their AI journey. No prior AI experience required—bring your curiosity and build
                a complete project step by step.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {[
                { step: '01', icon: Brain, title: 'Learn Core Concepts', desc: 'Grasp practical AI workflows fast.' },
                { step: '02', icon: Terminal, title: 'Code Along Live', desc: 'Connect APIs & test in real time.' },
                { step: '03', icon: Rocket, title: 'Deploy & Showcase', desc: 'Publish for your resume & peers.' },
              ].map((item) => (
                <div key={item.step} className="bg-white border border-border rounded-xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="p-2 rounded-lg bg-primary-50 text-primary-600">
                      <item.icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold text-muted-text">{item.step}</span>
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-text">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section id="curriculum" className="py-16 lg:py-20 px-4 bg-primary-50/70 border-y border-primary-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 bg-white px-3 py-1 rounded-full border border-primary-200 mb-3">
              <Terminal className="h-3.5 w-3.5" />
              Workshop Curriculum
            </span>
            <h2 className="text-3xl font-bold mb-3">What You'll Learn</h2>
            <p className="text-muted-text">
              Six focused modules structured to take you from core ideas to a working deployment.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {curriculumItems.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl border border-border shadow-sm hover:shadow-md hover:border-primary-200 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Should Attend */}
      <section id="audience" className="py-16 lg:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-3">Who Should Attend</h2>
            <p className="text-muted-text">
              Whether you are exploring AI for the first time or preparing for placements, this session fits right in.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {audienceItems.map((item, index) => (
              <div
                key={index}
                className="card text-center hover:shadow-md hover:border-primary-200 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Community & Ambassador Section */}
      <section className="py-16 lg:py-20 px-4 bg-white border-y border-border">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full">
              <Users className="h-3.5 w-3.5" />
              Campus Ambassador Network
            </span>
            <h2 className="text-3xl font-bold">
              Grow Together with Your Campus Tech Community
            </h2>
            <p className="text-muted-text text-lg leading-relaxed">
              Invite classmates with your personal referral link or QR code, climb the campus
              leaderboard, and help peers across colleges unlock hands-on AI skills.
            </p>

            <div className="space-y-3">
              {[
                { icon: Share2, text: 'Instant referral link & WhatsApp sharing after registration' },
                { icon: QrCode, text: 'Downloadable QR code for campus posters and clubs' },
                { icon: Trophy, text: 'Live campus leaderboard & verified impact tracking' },
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary-50 text-primary-600">
                    <feature.icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm sm:text-base text-text">{feature.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/register" className="btn btn-primary inline-flex items-center gap-2">
                Join the Workshop
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="btn btn-secondary inline-flex items-center gap-2">
                Ambassador Portal
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-background rounded-2xl border border-border p-3 shadow-md">
              <img
                src="/images/campus-community.jpg"
                alt="Campus students connected through referral links, QR codes, and community growth"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Benefits */}
      <section className="py-16 lg:py-20 px-4 bg-primary-50/60">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Workshop Benefits</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefitItems.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white p-4 rounded-xl border border-border shadow-sm"
              >
                <div className="p-2 rounded-lg bg-primary-50 text-primary-600 shrink-0">
                  <benefit.icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium text-text">{benefit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 lg:py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full mb-3">
              <HelpCircle className="h-3.5 w-3.5" />
              Got Questions?
            </span>
            <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="card hover:border-primary-200 transition-colors">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1.5">{faq.q}</h3>
                    <p className="text-sm text-muted-text leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary-700 via-primary-800 to-[#072947] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary-200 text-sm mb-4">
            <Rocket className="h-4 w-4" />
            Limited Spots Available
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your AI Journey?
          </h2>
          <p className="text-lg md:text-xl text-gray-200 mb-8">
            Reserve your free seat today and build your first AI project in 60 minutes.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-white text-primary-800 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-50 shadow-lg transition-all"
          >
            REGISTER FOR FREE
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 bg-[#072947] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white px-3 py-1.5 rounded-lg">
              <BrandLogo className="h-7 w-auto" />
            </div>
            <span className="text-sm text-gray-300">CampusGrowth Platform</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-300">
            <Link to="/register" className="hover:text-white transition-colors">
              Register
            </Link>
            <Link to="/login" className="hover:text-white transition-colors">
              Portal Login
            </Link>
          </div>

          <p className="text-sm text-gray-400">
            © 2026 NxtWave CampusGrowth. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
