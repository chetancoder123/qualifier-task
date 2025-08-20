import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Home, ChevronLeft, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

export default function Login() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{[key: string]: string}>({});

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
    
    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else {
      const emailError = validateEmail(email);
      if (emailError) {
        newErrors.email = emailError;
      }
    }
    
    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else {
      const passwordError = validatePassword(password);
      if (passwordError) {
        newErrors.password = passwordError;
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (!validateForm()) {
      toast({
        title: "Please fix the errors",
        description: "Email and password are required to login.",
        variant: "destructive",
      });
      return;
    }
    
    console.log("Login attempt with:", { email, password });
    toast({
      title: "Login successful!",
      description: "Welcome back to PopX!",
    });
    navigate("/account-settings");
  };

  const goHome = () => {
    navigate("/");
  };

  const goBack = () => {
    navigate("/");
  };

  const goNext = () => {
    // Navigate to next page
    navigate("/register");
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex flex-col justify-start pt-8 space-y-8 p-6">
        {/* Content */}
        <div className="space-y-4 text-left">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Signin to your PopX account
          </h1>
          <p className="text-gray-600 leading-relaxed text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        
        {/* Form Fields */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-purple-600">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`form-input w-full py-3 px-4 rounded-xl border-0 shadow-sm ${
                errors.password ? 'border-red-500 border-2' : ''
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>
        </div>
        
        {/* Login Button */}
        <div className="pt-4">
          <Button 
            className="gradient-button w-full py-4 px-8 font-semibold text-white rounded-xl text-lg"
            onClick={handleLogin}
          >
            Login
          </Button>
        </div>
      </div>
      
      {/* Page Navigation */}
      <div className="flex items-center justify-center p-4 space-x-4">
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
          <span className="text-sm font-medium text-gray-900">2</span>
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