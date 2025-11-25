import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  User,
  Bell,
  Shield,
  Globe,
  Moon,
  Smartphone,
  HelpCircle,
  FileText,
  LogOut,
  ChevronRight,
  Mail,
  Lock,
  Eye,
  Trash2,
  Download,
  Upload,
  Layers,
} from "lucide-react";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { useAuth } from "../contexts/AuthContext";
import { Separator } from "./ui/separator";

interface SettingsPageProps {
  onBack: () => void;
  onNavigate: (view: string, data?: any) => void;
}

export function SettingsPage({ onBack, onNavigate }: SettingsPageProps) {
  const { user, logout } = useAuth();
  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailNotifications: false,
    priceAlerts: true,
    dealNotifications: true,
    communityUpdates: false,
    darkMode: true,
    dataSaver: false,
    autoPlayVideos: false,
    showOnlineStatus: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleLogout = () => {
    logout();
    onNavigate("login");
  };

  const settingsSections = [
    {
      title: "Account",
      items: [
        {
          icon: User,
          label: "Edit Profile",
          description: "Update your personal information",
          action: () => onNavigate("edit-profile"),
          showArrow: true,
        },
        {
          icon: Mail,
          label: "Email",
          description: user?.email || "",
          action: () => onNavigate("change-email"),
          showArrow: true,
        },
        {
          icon: Lock,
          label: "Change Password",
          description: "Update your password",
          action: () => onNavigate("change-password"),
          showArrow: true,
        },
      ],
    },
    {
      title: "Notifications",
      items: [
        {
          icon: Bell,
          label: "Push Notifications",
          description: "Get notified about updates",
          toggle: true,
          value: settings.pushNotifications,
          onChange: () => toggleSetting("pushNotifications"),
        },
        {
          icon: Mail,
          label: "Email Notifications",
          description: "Receive emails about activity",
          toggle: true,
          value: settings.emailNotifications,
          onChange: () => toggleSetting("emailNotifications"),
        },
        {
          icon: Bell,
          label: "Price Alerts",
          description: "Get alerted when prices drop",
          toggle: true,
          value: settings.priceAlerts,
          onChange: () => toggleSetting("priceAlerts"),
        },
        {
          icon: Bell,
          label: "Deal Notifications",
          description: "Receive notifications about deals",
          toggle: true,
          value: settings.dealNotifications,
          onChange: () => toggleSetting("dealNotifications"),
        },
        {
          icon: Bell,
          label: "Community Updates",
          description: "Get notified about community activity",
          toggle: true,
          value: settings.communityUpdates,
          onChange: () => toggleSetting("communityUpdates"),
        },
      ],
    },
    {
      title: "Preferences",
      items: [
        {
          icon: Moon,
          label: "Dark Mode",
          description: "Use dark theme",
          toggle: true,
          value: settings.darkMode,
          onChange: () => toggleSetting("darkMode"),
        },
        {
          icon: Globe,
          label: "Language",
          description: "English",
          action: () => onNavigate("language"),
          showArrow: true,
        },
        {
          icon: Smartphone,
          label: "Data Saver",
          description: "Reduce data usage",
          toggle: true,
          value: settings.dataSaver,
          onChange: () => toggleSetting("dataSaver"),
        },
        {
          icon: Eye,
          label: "Auto-play Videos",
          description: "Automatically play videos in feed",
          toggle: true,
          value: settings.autoPlayVideos,
          onChange: () => toggleSetting("autoPlayVideos"),
        },
      ],
    },
    {
      title: "Privacy & Security",
      items: [
        {
          icon: Shield,
          label: "Privacy Settings",
          description: "Control your privacy",
          action: () => onNavigate("privacy-settings"),
          showArrow: true,
        },
        {
          icon: Eye,
          label: "Show Online Status",
          description: "Let others see when you're online",
          toggle: true,
          value: settings.showOnlineStatus,
          onChange: () => toggleSetting("showOnlineStatus"),
        },
        {
          icon: Download,
          label: "Download My Data",
          description: "Get a copy of your data",
          action: () => {},
          showArrow: true,
        },
      ],
    },
    {
      title: "About",
      items: [
        {
          icon: HelpCircle,
          label: "Help & Support",
          description: "Get help with Rava",
          action: () => onNavigate("help"),
          showArrow: true,
        },
        {
          icon: Layers,
          label: "C.A.R.E. Framework",
          description: "View UX enhancements & user journey improvements",
          action: () => onNavigate("care-framework"),
          showArrow: true,
          badge: "New",
        },
        {
          icon: Layers,
          label: "System Map",
          description: "View app architecture & flows",
          action: () => onNavigate("system-map"),
          showArrow: true,
        },
        {
          icon: FileText,
          label: "Terms & Conditions",
          description: "Read our terms",
          action: () => onNavigate("terms"),
          showArrow: true,
        },
        {
          icon: FileText,
          label: "Privacy Policy",
          description: "How we handle your data",
          action: () => onNavigate("privacy"),
          showArrow: true,
        },
        {
          icon: Smartphone,
          label: "App Version",
          description: "1.0.0",
          showArrow: false,
        },
      ],
    },
  ];

  return (
    <div className="pb-8">
      {/* Settings Sections */}
      <div className="space-y-6 px-5 pt-6">
        {settingsSections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h3 className="text-gray-400 text-sm mb-3 px-1">{section.title}</h3>
            <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex}>
                  <div
                    className={`flex items-center gap-3 p-4 ${
                      item.action || item.toggle ? "active:bg-gray-800/80" : ""
                    }`}
                    onClick={item.action}
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-700/50 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-gray-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white mb-0.5">{item.label}</h4>
                      <p className="text-gray-400 text-sm truncate">{item.description}</p>
                    </div>
                    {item.toggle && (
                      <Switch
                        checked={item.value}
                        onCheckedChange={item.onChange}
                        onClick={(e) => e.stopPropagation()}
                      />
                    )}
                    {item.showArrow && (
                      <ChevronRight className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </div>
                  {itemIndex < section.items.length - 1 && (
                    <Separator className="bg-gray-700/50" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Danger Zone */}
        <div>
          <h3 className="text-gray-400 text-sm mb-3 px-1">Danger Zone</h3>
          <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-4 active:bg-gray-800/80"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                <LogOut className="w-5 h-5 text-red-400" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-red-400">Log Out</h4>
                <p className="text-gray-400 text-sm">Sign out of your account</p>
              </div>
            </button>
            
            <Separator className="bg-gray-700/50" />
            
            <button
              onClick={() => onNavigate("delete-account")}
              className="w-full flex items-center gap-3 p-4 active:bg-gray-800/80"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-400" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-red-400">Delete Account</h4>
                <p className="text-gray-400 text-sm">Permanently delete your account</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      {/* App Info */}
      <div className="mt-6 text-center">
        <p className="text-gray-500 text-sm">AETHER v1.0.0</p>
        <p className="text-gray-600 text-xs mt-1">Made with ❤️ in Karachi</p>
      </div>
    </div>
  );
}