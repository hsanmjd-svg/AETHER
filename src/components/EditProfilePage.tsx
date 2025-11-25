import { Camera, MapPin, Calendar, Mail, Phone, Globe, Instagram, Twitter, Linkedin, Save, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useToast } from "./MobileToast";

interface EditProfilePageProps {
  onBack: () => void;
  onNavigate?: (view: string) => void;
}

export function EditProfilePage({ onBack, onNavigate }: EditProfilePageProps) {
  const { addToast } = useToast();
  
  // Form state
  const [formData, setFormData] = useState({
    displayName: "TechEnthusiast_KHI",
    fullName: "Ahmed Khan",
    email: "ahmed.khan@example.com",
    phone: "+92 300 1234567",
    location: "Karachi, Pakistan",
    bio: "Tech enthusiast helping fellow Karachiites make smarter tech purchases. Active in the community since 2024.",
    website: "techreviews.com",
    instagram: "@techreviews_khi",
    twitter: "@techreviews",
    linkedin: "ahmed-khan-tech"
  });

  const [isUploading, setIsUploading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = () => {
    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      setIsUploading(false);
      addToast({
        type: "success",
        title: "Profile photo updated",
        description: "Your new profile photo has been uploaded"
      });
    }, 1500);
  };

  const handleCoverUpload = () => {
    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      setIsUploading(false);
      addToast({
        type: "success",
        title: "Cover photo updated",
        description: "Your new cover photo has been uploaded"
      });
    }, 1500);
  };

  const handleSaveProfile = () => {
    addToast({
      type: "success",
      title: "Profile updated",
      description: "Your changes have been saved successfully"
    });
    setTimeout(() => {
      onBack();
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Cover Photo Section */}
      <div className="relative h-40 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 border-b border-border">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
        <button
          onClick={handleCoverUpload}
          disabled={isUploading}
          className="absolute bottom-4 right-4 bg-[#0A0A0A]/80 backdrop-blur-xl border border-border rounded-full px-4 py-2 flex items-center gap-2 text-sm text-foreground hover:bg-card transition-colors tap-target"
        >
          <Camera size={16} />
          <span>Change Cover</span>
        </button>
      </div>

      {/* Profile Photo Section */}
      <div className="px-5 -mt-16 mb-6">
        <div className="relative inline-block">
          <div className="w-28 h-28 rounded-full border-4 border-background overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=techenthusiast"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={handleImageUpload}
            disabled={isUploading}
            className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-primary border-4 border-background flex items-center justify-center hover:bg-primary/80 transition-colors tap-target"
          >
            <Camera size={16} className="text-white" />
          </button>
        </div>
      </div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-5 space-y-6"
      >
        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-foreground">Basic Information</h3>
          
          <div className="space-y-2">
            <Label htmlFor="displayName" className="text-muted-foreground">Display Name</Label>
            <Input
              id="displayName"
              value={formData.displayName}
              onChange={(e) => handleInputChange("displayName", e.target.value)}
              className="bg-card border-border text-foreground"
              placeholder="Your display name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-muted-foreground">Full Name</Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) => handleInputChange("fullName", e.target.value)}
              className="bg-card border-border text-foreground"
              placeholder="Your full name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio" className="text-muted-foreground">Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => handleInputChange("bio", e.target.value)}
              className="bg-card border-border text-foreground resize-none"
              placeholder="Tell us about yourself..."
              rows={4}
            />
            <p className="text-xs text-muted-foreground">{formData.bio.length}/200 characters</p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          <h3 className="text-foreground">Contact Information</h3>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-muted-foreground">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="bg-card border-border text-foreground pl-10"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-muted-foreground">Phone Number</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="bg-card border-border text-foreground pl-10"
                placeholder="+92 300 1234567"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="text-muted-foreground">Location</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                className="bg-card border-border text-foreground pl-10"
                placeholder="City, Country"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="space-y-4">
          <h3 className="text-foreground">Social Links</h3>
          
          <div className="space-y-2">
            <Label htmlFor="website" className="text-muted-foreground">Website</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="website"
                value={formData.website}
                onChange={(e) => handleInputChange("website", e.target.value)}
                className="bg-card border-border text-foreground pl-10"
                placeholder="yourwebsite.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="instagram" className="text-muted-foreground">Instagram</Label>
            <div className="relative">
              <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="instagram"
                value={formData.instagram}
                onChange={(e) => handleInputChange("instagram", e.target.value)}
                className="bg-card border-border text-foreground pl-10"
                placeholder="@username"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="twitter" className="text-muted-foreground">Twitter / X</Label>
            <div className="relative">
              <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="twitter"
                value={formData.twitter}
                onChange={(e) => handleInputChange("twitter", e.target.value)}
                className="bg-card border-border text-foreground pl-10"
                placeholder="@username"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkedin" className="text-muted-foreground">LinkedIn</Label>
            <div className="relative">
              <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="linkedin"
                value={formData.linkedin}
                onChange={(e) => handleInputChange("linkedin", e.target.value)}
                className="bg-card border-border text-foreground pl-10"
                placeholder="username"
              />
            </div>
          </div>
        </div>

        {/* Privacy Information */}
        <div className="bg-card/50 border border-border rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Calendar size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-foreground text-sm mb-1">Member since January 2024</p>
              <p className="text-xs text-muted-foreground">Your profile is visible to all Rava community members</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Fixed Bottom Save Button */}
      <div className="fixed bottom-20 left-0 right-0 bg-[#0A0A0A]/95 backdrop-blur-xl border-t border-border p-4 safe-area-pb">
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onBack}
            className="flex-1 border-border text-foreground hover:bg-accent"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveProfile}
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
          >
            <Save size={16} className="mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}