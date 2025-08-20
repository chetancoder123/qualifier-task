import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Home, ChevronLeft, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

export default function Register() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "yes"
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateEmail = (email: string) => {
    // Remove leading/trailing spaces and convert to lowercase
    const cleanEmail = email.trim().toLowerCase();
    
    // Check length constraints
    if (cleanEmail.length < 5) {
      return "Email must be at least 5 characters";
    }
    if (cleanEmail.length > 254) {
      return "Email must not exceed 254 characters";
    }
    
    // Check for spaces
    if (/\s/.test(cleanEmail)) {
      return "Email cannot contain spaces";
    }
    
    // Check for exactly one @ symbol
    const atCount = (cleanEmail.match(/@/g) || []).length;
    if (atCount !== 1) {
      return "Email must contain exactly one @ symbol";
    }
    
    // Split by @ to validate username and domain parts
    const [username, domain] = cleanEmail.split('@');
    
    // Validate username part (before @)
    if (!username || username.length === 0) {
      return "Email must have a username before @";
    }
    if (!/^[a-z0-9._%-]+$/.test(username)) {
      return "Username can only contain letters, numbers, and . _ % + - characters";
    }
    
    // Validate domain part (after @)
    if (!domain || domain.length === 0) {
      return "Email must have a domain after @";
    }
    if (!domain.includes('.')) {
      return "Domain must contain at least one dot";
    }
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) {
      return "Please enter a valid domain (e.g., gmail.com)";
    }
    
    return null; // No error
  };

  const validatePassword = (password: string) => {
    // Trim password and check if original had leading/trailing spaces
    const trimmedPassword = password.trim();
    if (password !== trimmedPassword) {
      return "Password cannot have spaces at the beginning or end";
    }
    
    // Check length constraints
    if (trimmedPassword.length < 8) {
      return "Password must be at least 8 characters";
    }
    if (trimmedPassword.length > 128) {
      return "Password must not exceed 128 characters";
    }
    
    // Check against common weak passwords
    const commonPasswords = [
      '123456', '123456789', 'qwerty', 'password', 'abc123',
      '111111', '123123', 'admin', 'letmein', 'welcome',
      'monkey', '1234567890', 'password123', '123qwe', 'qwerty123',
      'password1', '12345678', 'sunshine', 'iloveyou', 'princess',
      'admin123', 'welcome123', 'login', 'passw0rd', 'master',
      'hello', 'charlie', 'aa123456', 'qwertyuiop', 'qweasd'
    ];
    
    if (commonPasswords.includes(trimmedPassword.toLowerCase())) {
      return "This password is too common. Please choose a stronger password";
    }
    
    // Check for uppercase letter
    if (!/[A-Z]/.test(trimmedPassword)) {
      return "Password must contain at least 1 uppercase letter (A-Z)";
    }
    
    // Check for lowercase letter
    if (!/[a-z]/.test(trimmedPassword)) {
      return "Password must contain at least 1 lowercase letter (a-z)";
    }
    
    // Check for digit
    if (!/[0-9]/.test(trimmedPassword)) {
      return "Password must contain at least 1 digit (0-9)";
    }
    
    // Check for special character
    if (!/[!@#$%^&*?()\[\]{}<>.,;:'"\-_=+~`|\\\/ ]/.test(trimmedPassword)) {
      return "Password must contain at least 1 special character (!@#$%^&*? etc.)";
    }
    
    return null; // No error
  };


  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else {
      const emailError = validateEmail(formData.email);
      if (emailError) {
        newErrors.email = emailError;
      }
    }
    
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else {
      const passwordError = validatePassword(formData.password);
      if (passwordError) {
        newErrors.password = passwordError;
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateAccount = () => {
    if (!validateForm()) {
      toast({
        title: "Please fix the errors",
        description: "All required fields must be filled correctly.",
        variant: "destructive",
      });
      return;
    }
    
    console.log("Create account with:", formData);
    toast({
      title: "Account created successfully!",
      description: "Welcome to PopX!",
    });
    navigate("/account-settings");
  };

  const goHome = () => {
    navigate("/");
  };

  const goBack = () => {
    navigate("/login");
  };

  const goNext = () => {
    // Navigate to next page
    navigate("/account-settings");
  };

  return (
    <div className="h-full flex flex-col overflow-y-auto">
      <div className="flex-1 p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Create your PopX account
          </h1>
        </div>
        
        {/* Form Fields */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-medium text-purple-600">
              Full Name*
            </Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => handleInputChange("fullName", e.target.value)}
              className={`form-input w-full py-3 px-4 rounded-xl border-0 shadow-sm ${
                errors.fullName ? 'border-red-500 border-2' : ''
              }`}
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phoneNumber" className="text-sm font-medium text-purple-600">
              Phone number*
            </Label>
            <Input
              id="phoneNumber"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phoneNumber}
              onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
              className={`form-input w-full py-3 px-4 rounded-xl border-0 shadow-sm ${
                errors.phoneNumber ? 'border-red-500 border-2' : ''
              }`}
            />
            {errors.phoneNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-purple-600">
              Email address*
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className={`form-input w-full py-3 px-4 rounded-xl border-0 shadow-sm ${
                errors.email ? 'border-red-500 border-2' : ''
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-purple-600">
              Password*
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className={`form-input w-full py-3 px-4 rounded-xl border-0 shadow-sm ${
                errors.password ? 'border-red-500 border-2' : ''
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-sm font-medium text-purple-600">
              Company name
            </Label>
            <Input
              id="companyName"
              type="text"
              placeholder="Enter your company name"
              value={formData.companyName}
              onChange={(e) => handleInputChange("companyName", e.target.value)}
              className="form-input w-full py-3 px-4 rounded-xl border-0 shadow-sm"
            />
          </div>
          
          {/* Radio Group */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-gray-700">
              Are you an Agency?*
            </Label>
            <RadioGroup
              value={formData.isAgency}
              onValueChange={(value) => handleInputChange("isAgency", value)}
              className="flex items-center space-x-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem 
                  value="yes" 
                  id="yes"
                  className="border-purple-600 text-purple-600"
                />
                <Label htmlFor="yes" className="text-gray-700 cursor-pointer">
                  Yes
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem 
                  value="no" 
                  id="no"
                  className="border-gray-300 text-gray-300"
                />
                <Label htmlFor="no" className="text-gray-700 cursor-pointer">
                  No
                </Label>
              </div>
            </RadioGroup>
          </div>
        </div>
        
        {/* Create Account Button */}
        <div className="pt-4">
          <Button 
            className="gradient-button w-full py-4 px-8 font-semibold text-white rounded-xl text-lg"
            onClick={handleCreateAccount}
          >
            Create Account
          </Button>
        </div>
      </div>
      
      {/* Page Navigation */}
      <div className="flex items-center justify-center p-4 space-x-4 border-t border-gray-100">
        <Button
          variant="ghost"
          size="icon"
          onClick={goHome}
          className="p-2 text-gray-400 hover:text-gray-600"
        >
          <Home className="w-5 h-5" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={goBack}
          className="p-2 text-gray-400 hover:text-gray-600"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-900">3</span>
          <span className="text-sm text-gray-500">of</span>
          <span className="text-sm text-gray-500">4</span>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={goNext}
          className="p-2 text-gray-400 hover:text-gray-600"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}