import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Home, ChevronLeft } from "lucide-react";
import { useLocation } from "wouter";
import profileImage from "@assets/Screenshot 2025-08-20 131413_1755675865894.png";

export default function AccountSettings() {
  const [, navigate] = useLocation();

  const goHome = () => {
    navigate("/");
  };

  const goBack = () => {
    navigate("/register");
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 p-6 space-y-6">
        {/* Header */}
        <h1 className="text-xl font-semibold text-gray-700">
          Account Settings
        </h1>
        
        {/* User Profile Section */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Avatar className="w-16 h-16">
              <AvatarImage src={profileImage} alt="Profile" className="object-cover" />
              <AvatarFallback className="bg-gray-200 text-gray-600 text-lg font-medium">
                MD
              </AvatarFallback>
            </Avatar>
            <Badge 
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full p-0 flex items-center justify-center"
              style={{ backgroundColor: "var(--primary)" }}
            >
              <span className="text-white text-xs">✓</span>
            </Badge>
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 text-lg">
              Marry Doe
            </h3>
            <p className="text-gray-600 text-sm">
              Marry@Gmail.Com
            </p>
          </div>
        </div>
        
        {/* Description */}
        <div className="space-y-4">
          <p className="text-gray-600 text-sm leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
        
        {/* Empty space to match screenshot */}
        <div className="flex-1">
          {/* Empty space as shown in screenshot */}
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
          <span className="text-sm font-medium text-gray-900">4</span>
          <span className="text-sm text-gray-500">of</span>
          <span className="text-sm text-gray-500">4</span>
        </div>
        
        {/* No next button since this is the last page */}
        <div className="w-10 h-10"></div>
      </div>
    </div>
  );
}