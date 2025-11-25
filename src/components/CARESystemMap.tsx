import React, { useState } from 'react';
import { 
  Brain, MessageSquare, Users, GitCompare, Bookmark, 
  User, Home, TrendingUp, Target, Zap, BarChart3, 
  RefreshCw, ChevronRight, Star, Shield, Globe,
  Smartphone, DollarSign, AlertCircle, CheckCircle2,
  ArrowRight, ArrowRightLeft, Layers, MapPin, Layout,
  Sparkles, Heart, Search
} from 'lucide-react';

interface Node {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  children?: Node[];
  connections?: string[];
}

const CARESystemMap = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'diagram' | 'list'>('diagram');
  const [hoveredConnection, setHoveredConnection] = useState<string | null>(null);

  // Module data for visual diagram
  const modules = [
    {
      id: 'home',
      label: 'Home / Dashboard',
      icon: <Home className="w-5 h-5" />,
      color: 'emerald',
      description: 'Smart entry point with quick access',
      features: ['Quick action cards', 'Continue where you left off', 'Trending products'],
      connections: ['ai-chat', 'community', 'specsheet', 'saved']
    },
    {
      id: 'ai-chat',
      label: 'AI Chatbot',
      icon: <Brain className="w-5 h-5" />,
      color: 'green',
      description: 'Gemini-powered recommendations',
      features: ['Quick prompt helpers', 'Product cards (PKR)', 'Save, Compare, Share CTAs'],
      connections: ['community', 'specsheet', 'saved', 'profile']
    },
    {
      id: 'community',
      label: 'Community Feed',
      icon: <Users className="w-5 h-5" />,
      color: 'teal',
      description: 'Verified insights & discussions',
      features: ['Filters & tabs', 'Upvote, Comment, Save', 'Ask AI about post', 'Verified badges'],
      connections: ['ai-chat', 'saved', 'profile']
    },
    {
      id: 'specsheet',
      label: 'Specsheet Comparison',
      icon: <GitCompare className="w-5 h-5" />,
      color: 'cyan',
      description: 'Side-by-side analysis',
      features: ['Color-coded highlights', 'Layman Translation Mode', 'Use case summaries'],
      connections: ['ai-chat', 'saved', 'community']
    },
    {
      id: 'saved',
      label: 'Saved Items',
      icon: <Bookmark className="w-5 h-5" />,
      color: 'sky',
      description: 'Organized collections',
      features: ['AI Recs, Posts, Comparisons tabs', 'Revisit chat', 'Compare devices'],
      connections: ['ai-chat', 'specsheet', 'community']
    },
    {
      id: 'profile',
      label: 'Profile & Settings',
      icon: <User className="w-5 h-5" />,
      color: 'blue',
      description: 'Personalization hub',
      features: ['Edit preferences', 'Privacy settings', 'Track contributions', 'Sync history'],
      connections: ['ai-chat', 'community']
    }
  ];

  // Visual connection paths
  const connections = [
    { from: 'home', to: 'ai-chat', type: 'direct', label: 'Quick access' },
    { from: 'home', to: 'community', type: 'direct', label: 'Explore' },
    { from: 'home', to: 'specsheet', type: 'direct', label: 'Compare' },
    { from: 'home', to: 'saved', type: 'direct', label: 'Resume' },
    { from: 'ai-chat', to: 'community', type: 'bidirectional', label: 'Cross-verify' },
    { from: 'ai-chat', to: 'specsheet', type: 'bidirectional', label: 'Compare specs' },
    { from: 'ai-chat', to: 'saved', type: 'direct', label: 'Save recs' },
    { from: 'community', to: 'saved', type: 'direct', label: 'Save posts' },
    { from: 'specsheet', to: 'saved', type: 'direct', label: 'Save comparison' },
    { from: 'saved', to: 'ai-chat', type: 'loop', label: 'Continue research' },
    { from: 'profile', to: 'ai-chat', type: 'personalization', label: 'Personalize' },
    { from: 'profile', to: 'community', type: 'personalization', label: 'Track activity' }
  ];

  const getColorClasses = (color: string, isActive: boolean) => {
    const colorMap: Record<string, any> = {
      emerald: {
        border: isActive ? 'border-emerald-500' : 'border-gray-700 hover:border-emerald-500/50',
        bg: isActive ? 'bg-emerald-500/20' : 'bg-gray-900/80',
        shadow: isActive ? 'shadow-lg shadow-emerald-500/30' : '',
        iconBg: 'bg-emerald-500/20 group-hover:bg-emerald-500/30',
        iconText: 'text-emerald-400',
        glow: 'from-emerald-500/10',
        dot: 'bg-emerald-500/40'
      },
      green: {
        border: isActive ? 'border-green-500' : 'border-gray-700 hover:border-green-500/50',
        bg: isActive ? 'bg-green-500/20' : 'bg-gray-900/80',
        shadow: isActive ? 'shadow-lg shadow-green-500/30' : '',
        iconBg: 'bg-green-500/20 group-hover:bg-green-500/30',
        iconText: 'text-green-400',
        glow: 'from-green-500/10',
        dot: 'bg-green-500/40'
      },
      teal: {
        border: isActive ? 'border-teal-500' : 'border-gray-700 hover:border-teal-500/50',
        bg: isActive ? 'bg-teal-500/20' : 'bg-gray-900/80',
        shadow: isActive ? 'shadow-lg shadow-teal-500/30' : '',
        iconBg: 'bg-teal-500/20 group-hover:bg-teal-500/30',
        iconText: 'text-teal-400',
        glow: 'from-teal-500/10',
        dot: 'bg-teal-500/40'
      },
      cyan: {
        border: isActive ? 'border-cyan-500' : 'border-gray-700 hover:border-cyan-500/50',
        bg: isActive ? 'bg-cyan-500/20' : 'bg-gray-900/80',
        shadow: isActive ? 'shadow-lg shadow-cyan-500/30' : '',
        iconBg: 'bg-cyan-500/20 group-hover:bg-cyan-500/30',
        iconText: 'text-cyan-400',
        glow: 'from-cyan-500/10',
        dot: 'bg-cyan-500/40'
      },
      sky: {
        border: isActive ? 'border-sky-500' : 'border-gray-700 hover:border-sky-500/50',
        bg: isActive ? 'bg-sky-500/20' : 'bg-gray-900/80',
        shadow: isActive ? 'shadow-lg shadow-sky-500/30' : '',
        iconBg: 'bg-sky-500/20 group-hover:bg-sky-500/30',
        iconText: 'text-sky-400',
        glow: 'from-sky-500/10',
        dot: 'bg-sky-500/40'
      },
      blue: {
        border: isActive ? 'border-blue-500' : 'border-gray-700 hover:border-blue-500/50',
        bg: isActive ? 'bg-blue-500/20' : 'bg-gray-900/80',
        shadow: isActive ? 'shadow-lg shadow-blue-500/30' : '',
        iconBg: 'bg-blue-500/20 group-hover:bg-blue-500/30',
        iconText: 'text-blue-400',
        glow: 'from-blue-500/10',
        dot: 'bg-blue-500/40'
      }
    };
    return colorMap[color] || colorMap.blue;
  };

  const ModuleCard = ({ module, position }: { module: any; position: string }) => {
    const isActive = activeNode === module.id;
    const colors = getColorClasses(module.color, isActive);
    
    return (
      <div 
        className={`${position} transition-all duration-300 cursor-pointer group`}
        onClick={() => setActiveNode(isActive ? null : module.id)}
        onMouseEnter={() => setHoveredConnection(module.id)}
        onMouseLeave={() => setHoveredConnection(null)}
      >
        <div className={`
          relative p-4 rounded-xl border-2 backdrop-blur-sm transition-all
          ${colors.border} ${colors.bg} ${colors.shadow} ${isActive ? 'scale-105' : 'hover:shadow-md'}
        `}>
          {/* Glow effect */}
          <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${colors.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
          
          <div className="relative">
            {/* Icon & Title */}
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg transition-colors ${colors.iconBg} ${colors.iconText}`}>
                {module.icon}
              </div>
              <div className="flex-1">
                <div className="text-white font-medium">{module.label}</div>
                <div className="text-xs text-gray-400">{module.description}</div>
              </div>
            </div>

            {/* Features */}
            {isActive && (
              <div className="mt-3 space-y-1.5 pl-3 border-l-2 border-gray-700">
                {module.features.map((feature: string, i: number) => (
                  <div key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <ChevronRight className="w-3 h-3 mt-0.5 text-gray-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Connection indicator */}
        {!isActive && (
          <div className="mt-2 flex items-center justify-center gap-1">
            {module.connections.slice(0, 3).map((_: any, i: number) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
            ))}
          </div>
        )}
      </div>
    );
  };

  const DiagramView = () => {
    return (
      <div className="relative w-full">
        {/* Context Layer (Blue) */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4 px-4">
            <div className="w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50" />
            <h3 className="text-blue-400">C — CONTEXT</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 p-4 bg-blue-500/5 rounded-xl border border-blue-500/20">
            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-white">User Personas</span>
              </div>
              <div className="space-y-1 text-xs text-gray-400">
                <div>• Non-tech users (simple guidance)</div>
                <div>• Semi-tech users (validation)</div>
                <div>• Tech enthusiasts (deep dives)</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-white">Location</span>
              </div>
              <div className="text-xs text-gray-400">
                <div>Karachi, Pakistan</div>
                <div className="mt-1">Pricing in PKR, local brands</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-white">User Goals</span>
              </div>
              <div className="space-y-1 text-xs text-gray-400">
                <div>• Make informed purchases</div>
                <div>• Understand tech specs</div>
                <div>• Verify community trust</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-white">Pain Points</span>
              </div>
              <div className="space-y-1 text-xs text-gray-400">
                <div>• Confusing specs</div>
                <div>• Biased reviews</div>
                <div>• Inconsistent pricing</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Layer (Green) - Main Modules */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6 px-4">
            <div className="w-3 h-3 rounded-full bg-green-500 shadow-lg shadow-green-500/50" />
            <h3 className="text-green-400">A — ACTION</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-green-500/50 to-transparent" />
            <span className="text-xs text-gray-500">App Modules & User Flows</span>
          </div>

          {/* Module Grid */}
          <div className="relative">
            {/* Home (Center Top) */}
            <ModuleCard module={modules[0]} position="mx-auto mb-8 w-full max-w-md" />

            {/* Main Modules Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <ModuleCard module={modules[1]} position="" />
              <ModuleCard module={modules[2]} position="" />
              <ModuleCard module={modules[3]} position="" />
              <ModuleCard module={modules[4]} position="" />
            </div>

            {/* Profile (Bottom Center) */}
            <ModuleCard module={modules[5]} position="mx-auto w-full max-w-md" />

            {/* Visual Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" style={{ zIndex: -1 }}>
              <defs>
                <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.5" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Integration Highlights */}
          <div className="mt-6 p-4 bg-gradient-to-br from-green-900/20 to-cyan-900/20 border border-green-500/20 rounded-xl">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-green-400" />
              <span className="text-sm text-green-400">Key Integration Flows</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2 text-gray-300">
                <ArrowRightLeft className="w-3 h-3 text-green-500" />
                <span>AI ↔ Community (Cross-verify)</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <ArrowRightLeft className="w-3 h-3 text-cyan-500" />
                <span>AI ↔ Specsheet (Compare)</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <RefreshCw className="w-3 h-3 text-sky-500" />
                <span>Saved → AI (Revisit)</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Sparkles className="w-3 h-3 text-blue-500" />
                <span>Profile → All (Personalize)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Results Layer (Yellow) */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4 px-4">
            <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/50" />
            <h3 className="text-yellow-400">R — RESULTS</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-yellow-500/50 to-transparent" />
          </div>

          <div className="grid grid-cols-3 gap-4 p-4 bg-yellow-500/5 rounded-xl border border-yellow-500/20">
            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-white">Outputs</span>
              </div>
              <div className="space-y-1 text-xs text-gray-400">
                <div>• Clear recommendations</div>
                <div>• Community validation</div>
                <div>• Trust signals</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-white">KPIs</span>
              </div>
              <div className="space-y-1 text-xs text-gray-400">
                <div>• User engagement ↑</div>
                <div>• Saved products ↑</div>
                <div>• Decision confusion ↓</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <RefreshCw className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-white">Feedback Loops</span>
              </div>
              <div className="space-y-1 text-xs text-gray-400">
                <div>• "Was this helpful?"</div>
                <div>• Upvotes → AI learning</div>
                <div>• Community refinement</div>
              </div>
            </div>
          </div>
        </div>

        {/* Evaluation Layer (Red) */}
        <div>
          <div className="flex items-center gap-2 mb-4 px-4">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50" />
            <h3 className="text-red-400">E — EVALUATION</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-red-500/50 to-transparent" />
          </div>

          <div className="grid grid-cols-3 gap-4 p-4 bg-red-500/5 rounded-xl border border-red-500/20">
            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-4 h-4 text-red-400" />
                <span className="text-sm text-white">AI Learning</span>
              </div>
              <div className="space-y-1 text-xs text-gray-400">
                <div>• Community trends</div>
                <div>• Verified opinions</div>
                <div>• Continuous refinement</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-4 h-4 text-red-400" />
                <span className="text-sm text-white">UX Review</span>
              </div>
              <div className="space-y-1 text-xs text-gray-400">
                <div>• Nielsen heuristics</div>
                <div>• Translation refinement</div>
                <div>• Real-world benefits</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-gray-900/50 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-red-400" />
                <span className="text-sm text-white">Testing</span>
              </div>
              <div className="space-y-1 text-xs text-gray-400">
                <div>• A/B tests (chat tone)</div>
                <div>• Usability testing</div>
                <div>• Engagement analytics</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ListView = () => {
    const getListColorClasses = (color: string, isOpen: boolean) => {
      const colorMap: Record<string, any> = {
        blue: {
          border: isOpen ? 'border-blue-500' : 'border-gray-700',
          bg: isOpen ? 'bg-blue-500/10' : 'bg-gray-800/50',
          iconBg: 'bg-blue-500/20',
          iconText: 'text-blue-400',
          borderColor: '#3b82f6'
        },
        green: {
          border: isOpen ? 'border-green-500' : 'border-gray-700',
          bg: isOpen ? 'bg-green-500/10' : 'bg-gray-800/50',
          iconBg: 'bg-green-500/20',
          iconText: 'text-green-400',
          borderColor: '#22c55e'
        },
        yellow: {
          border: isOpen ? 'border-yellow-500' : 'border-gray-700',
          bg: isOpen ? 'bg-yellow-500/10' : 'bg-gray-800/50',
          iconBg: 'bg-yellow-500/20',
          iconText: 'text-yellow-400',
          borderColor: '#eab308'
        },
        red: {
          border: isOpen ? 'border-red-500' : 'border-gray-700',
          bg: isOpen ? 'bg-red-500/10' : 'bg-gray-800/50',
          iconBg: 'bg-red-500/20',
          iconText: 'text-red-400',
          borderColor: '#ef4444'
        }
      };
      return colorMap[color] || colorMap.blue;
    };

    const PhaseSection = ({ 
      title, 
      color, 
      icon, 
      items 
    }: { 
      title: string; 
      color: string; 
      icon: React.ReactNode; 
      items: { label: string; description: string; details: string[] }[];
    }) => {
      const [isOpen, setIsOpen] = useState(false);
      const colors = getListColorClasses(color, isOpen);
      
      return (
        <div className="mb-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${colors.border} ${colors.bg} hover:border-gray-600`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${colors.iconBg} ${colors.iconText}`}>
                {icon}
              </div>
              <span className="text-white">{title}</span>
            </div>
            <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
          </button>
          
          {isOpen && (
            <div className="mt-3 space-y-3 pl-4 border-l-2" style={{ borderColor: colors.borderColor }}>
              {items.map((item, i) => (
                <div key={i} className="p-3 rounded-lg bg-gray-800/50 border border-gray-700">
                  <div className="text-sm text-white mb-1">{item.label}</div>
                  <div className="text-xs text-gray-400 mb-2">{item.description}</div>
                  <div className="space-y-1">
                    {item.details.map((detail, j) => (
                      <div key={j} className="text-xs text-gray-500 flex items-start gap-2">
                        <ChevronRight className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="space-y-4">
        <PhaseSection
          title="C — CONTEXT"
          color="blue"
          icon={<Target className="w-5 h-5" />}
          items={[
            {
              label: 'User Personas',
              description: 'Three user types with distinct needs',
              details: ['Non-tech users (simple guidance)', 'Semi-tech users (validation)', 'Tech enthusiasts (deep comparisons)']
            },
            {
              label: 'Environment',
              description: 'Karachi, Pakistan market context',
              details: ['Localized PKR pricing', 'Regional brands (Samsung, Infinix, Tecno)', 'Limited trustworthy advice']
            },
            {
              label: 'Pain Points',
              description: 'Key user challenges',
              details: ['Confusing technical specs', 'Biased product reviews', 'Inconsistent local pricing', 'Language barriers']
            }
          ]}
        />

        <PhaseSection
          title="A — ACTION"
          color="green"
          icon={<Zap className="w-5 h-5" />}
          items={modules.map(m => ({
            label: m.label,
            description: m.description,
            details: m.features
          }))}
        />

        <PhaseSection
          title="R — RESULTS"
          color="yellow"
          icon={<BarChart3 className="w-5 h-5" />}
          items={[
            {
              label: 'Outputs',
              description: 'What users receive',
              details: ['Clear, digestible recommendations', 'Community validation', 'Trust signals via verified contributors']
            },
            {
              label: 'Success Metrics',
              description: 'Key performance indicators',
              details: ['Increased user engagement', 'More saved products', 'Reduced decision-making confusion']
            },
            {
              label: 'Feedback Loops',
              description: 'Continuous improvement mechanisms',
              details: ['"Was this helpful?" prompts', 'Upvotes inform AI learning', 'Community insights refine recommendations']
            }
          ]}
        />

        <PhaseSection
          title="E — EVALUATION"
          color="red"
          icon={<RefreshCw className="w-5 h-5" />}
          items={[
            {
              label: 'AI Learning',
              description: 'Machine learning improvements',
              details: ['Learn from community trends', 'Integrate verified opinions', 'Continuous model refinement']
            },
            {
              label: 'UX Iteration',
              description: 'User experience optimization',
              details: ['Nielsen Norman heuristics', 'Translation layer refinement', 'Real-world benefits focus']
            },
            {
              label: 'Testing Plan',
              description: 'Validation and analytics',
              details: ['A/B tests on chat tone', 'Usability testing with novice users', 'Engagement analytics tracking']
            }
          ]}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 pb-24">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-4">
            <Layers className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-400">CARE Framework System Map</span>
          </div>
          <h1 className="text-3xl mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            TechAdvisor
          </h1>
          <p className="text-gray-400">
            Complete Information Architecture & User Flow Diagram
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <button
            onClick={() => setViewMode('diagram')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              viewMode === 'diagram'
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                : 'bg-gray-800/50 text-gray-400 border border-gray-700 hover:border-gray-600'
            }`}
          >
            <Layout className="w-4 h-4" />
            <span className="text-sm">Diagram View</span>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              viewMode === 'list'
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                : 'bg-gray-800/50 text-gray-400 border border-gray-700 hover:border-gray-600'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span className="text-sm">List View</span>
          </button>
        </div>

        {/* Legend */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 mb-6">
          <div className="text-sm text-gray-400 mb-3">Visual Legend</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500 shadow-md shadow-blue-500/50" />
              <span className="text-sm text-gray-300">Context</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500 shadow-md shadow-green-500/50" />
              <span className="text-sm text-gray-300">Action</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-md shadow-yellow-500/50" />
              <span className="text-sm text-gray-300">Results</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 shadow-md shadow-red-500/50" />
              <span className="text-sm text-gray-300">Evaluation</span>
            </div>
          </div>
          <div className="pt-3 border-t border-gray-800 grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
            <div className="flex items-center gap-2 text-gray-400">
              <ArrowRight className="w-3 h-3" />
              <span>Direct flow</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <ArrowRightLeft className="w-3 h-3" />
              <span>Bidirectional</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <RefreshCw className="w-3 h-3" />
              <span>Feedback loop</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto">
        {viewMode === 'diagram' ? <DiagramView /> : <ListView />}
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-8 p-4 bg-gradient-to-br from-gray-900/50 to-purple-900/20 border border-gray-800 rounded-xl">
        <div className="text-sm text-gray-400">
          <div className="flex items-center gap-2 mb-2">
            <Smartphone className="w-4 h-4 text-purple-400" />
            <span className="text-white">Design Principles</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            <div>• Dark mode with Y2K-inspired aesthetics & subtle glows</div>
            <div>• Localized pricing in PKR for Karachi market</div>
            <div>• Bottom navigation optimized for mobile use</div>
            <div>• No dead ends - every action leads somewhere meaningful</div>
            <div>• Cross-module integration for seamless experience</div>
            <div>• Trust-first design with verified badges & transparency</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CARESystemMap;
