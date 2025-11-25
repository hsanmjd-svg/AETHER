import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, DollarSign, Target, Zap, ChevronRight, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";

interface AIPersonalizationSetupProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (preferences: UserPreferences) => void;
}

interface UserPreferences {
  budget: { min: number; max: number };
  interests: string[];
  brands: string[];
  priorities: string[];
}

const steps = [
  { id: 1, title: "Budget Range", icon: DollarSign },
  { id: 2, title: "Tech Interests", icon: Target },
  { id: 3, title: "Preferred Brands", icon: Zap },
  { id: 4, title: "Priorities", icon: Sparkles },
];

const interestOptions = [
  "Smartphones",
  "Laptops",
  "Gaming",
  "Photography",
  "Audio",
  "Wearables",
  "Accessories",
  "PC Building",
];

const brandOptions = [
  "Samsung",
  "Apple",
  "Infinix",
  "Tecno",
  "HP",
  "Dell",
  "ASUS",
  "Lenovo",
  "Sony",
  "Xiaomi",
];

const priorityOptions = [
  { id: "performance", label: "Performance", icon: "⚡" },
  { id: "battery", label: "Battery Life", icon: "🔋" },
  { id: "camera", label: "Camera Quality", icon: "📸" },
  { id: "value", label: "Value for Money", icon: "💰" },
  { id: "brand", label: "Brand Reputation", icon: "🏆" },
  { id: "design", label: "Design & Build", icon: "🎨" },
];

export function AIPersonalizationSetup({ isOpen, onClose, onComplete }: AIPersonalizationSetupProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [budget, setBudget] = useState([30000, 150000]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([]);

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    const preferences: UserPreferences = {
      budget: { min: budget[0], max: budget[1] },
      interests: selectedInterests,
      brands: selectedBrands,
      priorities: selectedPriorities,
    };
    onComplete(preferences);
    onClose();
  };

  const toggleSelection = (item: string, list: string[], setList: (items: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return true;
      case 2:
        return selectedInterests.length > 0;
      case 3:
        return selectedBrands.length > 0;
      case 4:
        return selectedPriorities.length > 0;
      default:
        return false;
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="container max-w-md mx-auto h-full flex flex-col p-6">
        {/* Header */}
        <motion.div
          className="mb-8 mt-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center soft-glow">
              <Sparkles className="text-primary" size={24} />
            </div>
            <div>
              <h1 className="text-foreground">AI Personalization</h1>
              <p className="text-muted-foreground">
                Help us understand your preferences
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-between items-center">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;

              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <motion.div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        isCompleted
                          ? "bg-primary text-primary-foreground"
                          : isActive
                          ? "bg-primary/20 border-2 border-primary text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                      animate={{ scale: isActive ? 1.1 : 1 }}
                    >
                      {isCompleted ? <Check size={16} /> : <Icon size={16} />}
                    </motion.div>
                    <span className="text-[10px] text-muted-foreground mt-1 text-center">
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-0.5 flex-1 mx-1 mb-5 ${
                        isCompleted ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className="space-y-6"
              >
                <Card className="p-6 bg-card border-border">
                  <h2 className="text-foreground mb-2">
                    What's your budget range?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Set your preferred price range for tech products
                  </p>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        ₨{budget[0].toLocaleString()}
                      </Badge>
                      <span className="text-muted-foreground">to</span>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        ₨{budget[1].toLocaleString()}
                      </Badge>
                    </div>

                    <Slider
                      min={10000}
                      max={500000}
                      step={10000}
                      value={budget}
                      onValueChange={setBudget}
                      className="w-full"
                    />

                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: "Budget", range: [20000, 60000] },
                        { label: "Mid-Range", range: [60000, 150000] },
                        { label: "Premium", range: [150000, 300000] },
                      ].map((preset) => (
                        <Button
                          key={preset.label}
                          variant="outline"
                          size="sm"
                          onClick={() => setBudget(preset.range)}
                          className="border-border hover:border-primary/30"
                        >
                          {preset.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className="space-y-6"
              >
                <Card className="p-6 bg-card border-border">
                  <h2 className="text-foreground mb-2">
                    What tech interests you?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Select categories you're interested in
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {interestOptions.map((interest) => (
                      <motion.button
                        key={interest}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          selectedInterests.includes(interest)
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card text-foreground hover:border-primary/30"
                        }`}
                        onClick={() =>
                          toggleSelection(interest, selectedInterests, setSelectedInterests)
                        }
                        whileTap={{ scale: 0.95 }}
                      >
                        <div className="flex items-center justify-between">
                          <span>{interest}</span>
                          {selectedInterests.includes(interest) && (
                            <Check size={16} className="text-primary" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className="space-y-6"
              >
                <Card className="p-6 bg-card border-border">
                  <h2 className="text-foreground mb-2">
                    Preferred brands?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Select brands you trust or prefer
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {brandOptions.map((brand) => (
                      <motion.button
                        key={brand}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          selectedBrands.includes(brand)
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card text-foreground hover:border-primary/30"
                        }`}
                        onClick={() =>
                          toggleSelection(brand, selectedBrands, setSelectedBrands)
                        }
                        whileTap={{ scale: 0.95 }}
                      >
                        <div className="flex items-center justify-between">
                          <span>{brand}</span>
                          {selectedBrands.includes(brand) && (
                            <Check size={16} className="text-primary" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className="space-y-6"
              >
                <Card className="p-6 bg-card border-border">
                  <h2 className="text-foreground mb-2">
                    What matters most?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Choose your top priorities when buying tech
                  </p>

                  <div className="space-y-3">
                    {priorityOptions.map((priority) => (
                      <motion.button
                        key={priority.id}
                        className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                          selectedPriorities.includes(priority.id)
                            ? "border-primary bg-primary/10"
                            : "border-border bg-card hover:border-primary/30"
                        }`}
                        onClick={() =>
                          toggleSelection(
                            priority.id,
                            selectedPriorities,
                            setSelectedPriorities
                          )
                        }
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="text-2xl">{priority.icon}</span>
                        <span
                          className={`flex-1 text-left ${
                            selectedPriorities.includes(priority.id)
                              ? "text-primary"
                              : "text-foreground"
                          }`}
                        >
                          {priority.label}
                        </span>
                        {selectedPriorities.includes(priority.id) && (
                          <Check size={20} className="text-primary" />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex gap-3">
          {currentStep > 1 && (
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex-1 border-border"
            >
              Back
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex-1 glass-card border-2 text-white hover:bg-opacity-90"
            style={{
              background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
              borderColor: 'transparent',
            }}
          >
            {currentStep === steps.length ? (
              <>
                Complete Setup
                <Check size={16} className="ml-2" />
              </>
            ) : (
              <>
                Continue
                <ChevronRight size={16} className="ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}