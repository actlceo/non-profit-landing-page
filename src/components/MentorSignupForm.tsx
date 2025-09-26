import { useState } from "react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { motion } from "motion/react";
import { User, Mail, Phone, Building, Briefcase, Linkedin, MessageSquare, X } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface MentorSignupFormProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  description: string;
  linkedin: string;
  designation: string;
  company: string;
}

export function MentorSignupForm({ isOpen, onClose }: MentorSignupFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    description: "",
    linkedin: "",
    designation: "",
    company: "",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.description.trim()) {
      newErrors.description = "Please tell us about yourself";
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Please provide at least 10 characters";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Store in Supabase
      const response = await fetch('/supabase/functions/server/make-server-e54ec6d3/mentor-signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'mentor_signup',
          timestamp: new Date().toISOString(),
          source: 'mentorhub_website',
          referrer: window.location.href,
          ...formData
        }),
      });

      // Always proceed with Gmail creation, even if Supabase fails
      const responseData = response.ok ? await response.json() : null;
      
      if (responseData) {
        console.log('Mentor signup recorded successfully:', responseData);
      } else {
        console.warn('Failed to record mentor signup in database, but proceeding with email');
      }

      // Create Gmail compose URL with form data
      const subject = encodeURIComponent('New Mentor Application - mentorhub.net');
      const body = encodeURIComponent(`
Hello,

A new mentor has signed up through the mentorhub.net website:

Name: ${formData.name || 'Not provided'}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Company: ${formData.company || 'Not provided'}
Designation: ${formData.designation || 'Not provided'}
LinkedIn: ${formData.linkedin || 'Not provided'}

About them:
${formData.description}

Best regards,
MentorHub.net
      `);
      
      const gmailUrl = `https://mail.google.com/mail/?view=cm&to=actl.ceo@gmail.com&su=${subject}&body=${body}`;
      
      // Open Gmail in new tab
      window.open(gmailUrl, '_blank');
      
      toast.success("Thank you! Your application has been submitted successfully.");
      
      // Reset form and close
      setFormData({
        name: "",
        email: "",
        phone: "",
        description: "",
        linkedin: "",
        designation: "",
        company: "",
      });
      onClose();
      
    } catch (error) {
      console.error('Error submitting mentor application:', error);
      
      // Even if there's an error, still try to open Gmail as fallback
      try {
        const subject = encodeURIComponent('New Mentor Application - mentorhub.net');
        const body = encodeURIComponent(`
Hello,

A new mentor has signed up through the mentorhub.net website:

Name: ${formData.name || 'Not provided'}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Company: ${formData.company || 'Not provided'}
Designation: ${formData.designation || 'Not provided'}
LinkedIn: ${formData.linkedin || 'Not provided'}

About them:
${formData.description}

Best regards,
MentorHub.net
        `);
        
        const gmailUrl = `https://mail.google.com/mail/?view=cm&to=actl.ceo@gmail.com&su=${subject}&body=${body}`;
        window.open(gmailUrl, '_blank');
        
        toast.success("Your application has been submitted via email.");
        onClose();
      } catch (gmailError) {
        toast.error("There was an error submitting your application. Please try again or contact us directly at actl.ceo@gmail.com");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Become a Mentor
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <DialogDescription className="text-muted-foreground">
            Join our community of experienced professionals helping the next generation of entrepreneurs.
          </DialogDescription>
        </DialogHeader>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6 mt-6"
        >
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Full Name
              <span className="text-xs text-muted-foreground">(Optional)</span>
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter your full name"
              className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Email Field - Required */}
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email Address
              <span className="text-red-500 text-xs">*Required</span>
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="your.email@company.com"
              className={`transition-all duration-200 focus:ring-2 focus:ring-primary/20 ${
                errors.email ? 'border-red-500 focus:ring-red-500/20' : ''
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          {/* Phone Field */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Phone Number
              <span className="text-xs text-muted-foreground">(Optional)</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Company Field */}
          <div className="space-y-2">
            <Label htmlFor="company" className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              Company
              <span className="text-xs text-muted-foreground">(Optional)</span>
            </Label>
            <Input
              id="company"
              value={formData.company}
              onChange={(e) => handleInputChange('company', e.target.value)}
              placeholder="Your current company"
              className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Designation Field */}
          <div className="space-y-2">
            <Label htmlFor="designation" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Job Title / Designation
              <span className="text-xs text-muted-foreground">(Optional)</span>
            </Label>
            <Input
              id="designation"
              value={formData.designation}
              onChange={(e) => handleInputChange('designation', e.target.value)}
              placeholder="e.g., CEO, Founder, Senior Developer"
              className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* LinkedIn Field */}
          <div className="space-y-2">
            <Label htmlFor="linkedin" className="flex items-center gap-2">
              <Linkedin className="h-4 w-4" />
              LinkedIn Profile
              <span className="text-xs text-muted-foreground">(Optional)</span>
            </Label>
            <Input
              id="linkedin"
              value={formData.linkedin}
              onChange={(e) => handleInputChange('linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/yourprofile"
              className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Description Field - Required */}
          <div className="space-y-2">
            <Label htmlFor="description" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Tell us about yourself
              <span className="text-red-500 text-xs">*Required</span>
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Share your background, experience, areas of expertise, and why you'd like to become a mentor..."
              rows={4}
              className={`transition-all duration-200 focus:ring-2 focus:ring-primary/20 resize-none ${
                errors.description ? 'border-red-500 focus:ring-red-500/20' : ''
              }`}
            />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description}</p>
            )}
            <p className="text-xs text-muted-foreground">
              {formData.description.length}/500 characters
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting...
                </div>
              ) : (
                "Submit Application"
              )}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground text-center pt-2">
            By submitting this form, you agree to be contacted by our team regarding mentorship opportunities.
          </p>
        </motion.form>
      </DialogContent>
    </Dialog>
  );
}