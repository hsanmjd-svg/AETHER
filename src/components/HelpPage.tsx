import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Search,
  HelpCircle,
  MessageCircle,
  Mail,
  Phone,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Book,
  Video,
  FileText,
} from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

interface HelpPageProps {
  onBack: () => void;
  onNavigate: (view: string, data?: any) => void;
}

export function HelpPage({ onBack, onNavigate }: HelpPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const quickLinks = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      color: "from-blue-500 to-cyan-500",
      action: () => onNavigate("ai"),
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us an email",
      color: "from-purple-500 to-pink-500",
      action: () => {},
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "+92 21 1234 5678",
      color: "from-green-500 to-emerald-500",
      action: () => {},
    },
    {
      icon: Book,
      title: "User Guide",
      description: "Complete app documentation",
      color: "from-orange-500 to-red-500",
      action: () => {},
    },
  ];

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          id: "1",
          question: "How do I create an account?",
          answer:
            "You can create an account by tapping the 'Sign Up' button on the login screen. Fill in your details including name, email, and password. You'll receive a verification email to confirm your account.",
        },
        {
          id: "2",
          question: "Is TechTrust free to use?",
          answer:
            "Yes! TechTrust is completely free to use. You can browse products, read reviews, compare specifications, and get AI-powered recommendations at no cost.",
        },
      ],
    },
    {
      category: "Product Comparison",
      questions: [
        {
          id: "3",
          question: "How do I compare products?",
          answer:
            "Navigate to the 'Compare' tab, then tap 'Add Product' to select items you want to compare. You can compare up to 4 products side-by-side with detailed specifications.",
        },
        {
          id: "4",
          question: "Can I save my comparisons?",
          answer:
            "Yes! Your comparisons are automatically saved. You can access them later from your profile under the 'Comparisons' tab.",
        },
      ],
    },
    {
      category: "Community",
      questions: [
        {
          id: "5",
          question: "How do I post in the community?",
          answer:
            "Tap the '+' button on the Community feed. You can share your thoughts, ask questions, or post reviews. Make sure to select the appropriate category for your post.",
        },
        {
          id: "6",
          question: "What are Trust Points?",
          answer:
            "Trust Points are earned by being helpful in the community. You gain points when your posts receive upvotes, when you help others, and when you contribute quality content.",
        },
      ],
    },
    {
      category: "Shopping & Deals",
      questions: [
        {
          id: "7",
          question: "How do I find the best deals?",
          answer:
            "Check the 'Deals' section for current offers. You can also enable price alerts on products in your wishlist to get notified when prices drop.",
        },
        {
          id: "8",
          question: "Are the prices accurate?",
          answer:
            "We update prices regularly from verified stores in Karachi. However, prices may vary. Always confirm the final price with the store before purchasing.",
        },
      ],
    },
    {
      category: "Account & Privacy",
      questions: [
        {
          id: "9",
          question: "How do I change my password?",
          answer:
            "Go to Settings > Account > Change Password. You'll need to enter your current password and then your new password twice to confirm.",
        },
        {
          id: "10",
          question: "Is my data safe?",
          answer:
            "Yes. We take privacy seriously. Your data is encrypted and stored securely. We never share your personal information with third parties without your consent.",
        },
      ],
    },
  ];

  const filteredFaqs = faqs.map((category) => ({
    ...category,
    questions: category.questions.filter(
      (q) =>
        searchQuery === "" ||
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.questions.length > 0);

  return (
    <div className="pb-8">
      {/* Search Bar - Flush with header */}
      <div className="sticky top-[57px] z-10 bg-[#0A0A0A]/95 backdrop-blur-lg border-b border-border px-5 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for help..."
            className="pl-10 bg-card border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Quick Links */}
      <div className="mb-6">
        <h2 className="text-white mb-3">Contact Support</h2>
        <div className="grid grid-cols-2 gap-3">
          {quickLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.button
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={link.action}
                className="bg-gray-800/50 rounded-2xl p-4 border border-gray-700/50 text-left active:scale-95 transition-transform"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-3`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-white mb-0.5">{link.title}</h4>
                <p className="text-gray-400 text-sm">{link.description}</p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* FAQs */}
      <div>
        <h2 className="text-white mb-3">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {filteredFaqs.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-gray-400 text-sm mb-2">{category.category}</h3>
              <Accordion type="single" collapsible className="space-y-2">
                {category.questions.map((faq, index) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className="bg-gray-800/50 rounded-xl border border-gray-700/50 px-4 data-[state=open]:bg-gray-800/80"
                  >
                    <AccordionTrigger className="text-white text-left hover:no-underline py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-300 pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>

      {/* Still Need Help */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-4 border border-blue-500/20"
      >
        <div className="flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-white text-sm mb-1">Still need help?</h4>
            <p className="text-gray-300 text-sm mb-3">
              Our support team is here to help you with any questions
            </p>
            <Button
              size="sm"
              className="bg-blue-500 hover:bg-blue-600 text-white"
              onClick={() => onNavigate("ai")}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat with Support
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Additional Resources */}
      <div className="mt-6">
        <h3 className="text-white mb-3">Additional Resources</h3>
        <div className="space-y-2">
          {[
            { icon: Book, title: "User Guide", description: "Complete documentation" },
            { icon: Video, title: "Video Tutorials", description: "Watch how-to videos" },
            { icon: FileText, title: "Release Notes", description: "What's new in v1.0.0" },
          ].map((resource, index) => {
            const Icon = resource.icon;
            return (
              <button
                key={index}
                className="w-full bg-gray-800/50 rounded-xl border border-gray-700/50 p-4 flex items-center gap-3 active:bg-gray-800/80 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-gray-700/50 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-300" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-white">{resource.title}</h4>
                  <p className="text-gray-400 text-sm">{resource.description}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-500" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}