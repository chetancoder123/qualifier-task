import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Onboarding() {
  const [, navigate] = useLocation();

  const handleCreateAccount = () => {
    // Navigate to registration flow
    navigate("/register");
  };

  const handleLogin = () => {
    // Navigate to login flow
    navigate("/login");
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center text-center space-y-8 p-8">
        {/* Step Indicator */}
        <div className="relative">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300"
            style={{ background: "linear-gradient(135deg, hsl(43 96% 56%) 0%, hsl(45 100% 65%) 100%)" }}
          >
            <span className="text-white font-bold text-xl">1</span>
          </div>
          <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-yellow-400/20 to-amber-400/20 blur-lg animate-pulse"></div>
        </div>
        
        {/* Content */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Welcome to PopX
          </h1>
          <p className="text-gray-600 leading-relaxed px-4 text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="w-full space-y-3 max-w-sm">
          <Button 
            className="gradient-button w-full py-4 px-8 font-semibold text-white rounded-xl text-lg"
            onClick={handleCreateAccount}
          >
            Create Account
          </Button>
          
          <Button 
            variant="secondary"
            className="w-full py-4 px-8 font-semibold rounded-xl text-lg border-2 hover:border-purple-300 transition-all duration-300 hover:shadow-lg"
            style={{ 
              background: "var(--gradient-secondary)",
              color: "var(--primary)",
              borderColor: "transparent"
            }}
            onClick={handleLogin}
          >
            Already Registered? Login
          </Button>
        </div>
      </div>
      
      {/* Page indicator at bottom */}
      <div className="flex justify-center items-center p-4 text-gray-400">
        <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full mx-1"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full mx-1"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full mx-1"></div>
        <span className="ml-4 text-sm font-medium">1 of 4</span>
      </div>
    </div>
  );
}
