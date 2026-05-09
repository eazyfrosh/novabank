import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Clock, TrendingUp, Users, DollarSign, CheckCircle, Sparkles } from 'lucide-react';

export default function HomeEnhanced() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Transfer money in seconds with our optimized payment system',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description: 'Your funds are protected with military-grade encryption',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Manage your finances anytime, anywhere from any device',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: TrendingUp,
      title: 'Smart Analytics',
      description: 'Track spending patterns and get personalized insights',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Entrepreneur',
      content: 'NovaBank has revolutionized how I manage my business finances. The interface is intuitive and the transfers are instant.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    },
    {
      name: 'Michael Chen',
      role: 'Freelancer',
      content: 'Finally, a bank that understands modern needs. The app is sleek, fast, and I love the spending analytics.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    },
    {
      name: 'Emma Davis',
      role: 'Student',
      content: 'No hidden fees, no complicated processes. NovaBank makes banking simple and transparent.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    },
  ];

  const stats = [
    { value: '500K+', label: 'Active Users', icon: Users },
    { value: '$2.5B+', label: 'Transactions', icon: DollarSign },
    { value: '150+', label: 'Countries', icon: Sparkles },
    { value: '99.9%', label: 'Uptime', icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setLocation('/')}>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300">
              <span className="text-white font-bold">NB</span>
            </div>
            <span className="font-bold text-lg text-foreground">NovaBank</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => setLocation('/')} className="text-foreground hover:text-cyan-400 transition-colors font-medium">Home</button>
            <button onClick={() => setLocation('/services')} className="text-muted-foreground hover:text-foreground transition-colors font-medium">Services</button>
            <button onClick={() => setLocation('/about')} className="text-muted-foreground hover:text-foreground transition-colors font-medium">About</button>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => setLocation('/login')}
              variant="outline"
              className="border-white/10 text-foreground hover:bg-white/5 transition-all"
            >
              Login
            </Button>
            <Button
              onClick={() => setLocation('/signup')}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white transition-all hover:shadow-lg hover:shadow-cyan-500/30"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Background gradient effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <main className="relative">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-32 space-y-8">
          <div className="text-center space-y-8">
            <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/15 border border-cyan-500/30 hover:border-cyan-500/50 transition-all duration-300 group">
              <span className="text-cyan-400 text-sm font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Welcome to the Future of Banking
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold text-foreground leading-tight">
              Smart Banking for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-pulse">Future</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Experience banking reimagined. Fast transfers, zero fees, and complete control over your finances—all in one beautiful app.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8">
              <Button
                onClick={() => setLocation('/signup')}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold h-14 px-10 text-lg transition-all hover:shadow-2xl hover:shadow-cyan-500/40 hover:scale-105 active:scale-95"
              >
                Open Account
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                onClick={() => setLocation('/services')}
                size="lg"
                className="border-2 border-white/20 text-foreground hover:bg-white/10 font-semibold h-14 px-10 text-lg transition-all hover:border-white/40"
              >
                Explore Services
              </Button>
            </div>
          </div>

          {/* Hero Card Illustration */}
          <div className="mt-20 relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 md:p-16 hover:border-white/40 transition-all duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { label: 'Account Balance', value: '$12,847.50', icon: '💰' },
                  { label: 'Monthly Savings', value: '+$2,345', icon: '📈' },
                  { label: 'Transactions', value: '24 this month', icon: '💳' },
                ].map((item, idx) => (
                  <div key={idx} className="text-center space-y-4 p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                    <span className="text-5xl block">{item.icon}</span>
                    <p className="text-muted-foreground text-sm font-medium tracking-wide">{item.label}</p>
                    <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-foreground">Why Choose NovaBank?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We've reimagined banking to be faster, simpler, and more secure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx} 
                  className="group relative overflow-hidden bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 space-y-6 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${feature.color}`} style={{opacity: '0.05'}} />
                  
                  <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="relative space-y-3">
                    <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-foreground">Loved by Users Worldwide</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of satisfied customers who've transformed their banking experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div 
                key={idx} 
                className="group relative overflow-hidden bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 space-y-6 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-cyan-500/10 to-blue-500/10" />
                
                <div className="relative flex items-center gap-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-cyan-500/30" />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                
                <p className="relative text-muted-foreground leading-relaxed italic">"{testimonial.content}"</p>
                
                <div className="relative flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 space-y-16">
          <div className="relative overflow-hidden bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-purple-600/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-12 md:p-20 space-y-12">
            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
            </div>

            <div className="relative text-center space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold text-foreground">Trusted by Millions</h2>
              <p className="text-xl text-muted-foreground">Join our growing community of smart investors</p>
            </div>

            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => {
                const StatIcon = stat.icon;
                return (
                  <div key={idx} className="text-center space-y-3 group">
                    <div className="flex justify-center">
                      <StatIcon className="w-8 h-8 text-cyan-400 group-hover:scale-125 transition-transform duration-300" />
                    </div>
                    <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{stat.value}</p>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 space-y-8">
          <div className="relative overflow-hidden bg-gradient-to-r from-cyan-500/20 to-blue-600/20 backdrop-blur-xl border border-white/20 rounded-3xl p-12 md:p-20 text-center space-y-8 group">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur-xl" />
            </div>

            <div className="relative space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold text-foreground">Ready to Transform Your Banking?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join thousands of users who are already experiencing the future of banking
              </p>
            </div>

            <div className="relative flex flex-col md:flex-row items-center justify-center gap-4">
              <Button
                onClick={() => setLocation('/signup')}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold h-14 px-10 text-lg transition-all hover:shadow-2xl hover:shadow-cyan-500/40 hover:scale-105 active:scale-95"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-center text-muted-foreground">
          <p>&copy; 2024 NovaBank. All rights reserved. This is a demo application.</p>
        </div>
      </footer>
    </div>
  );
}
