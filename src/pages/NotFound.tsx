// ============================================
// NOT FOUND PAGE (404) - Jab koi page na mile
// Ye page dikhega agar user galat URL pe jaye
// ============================================

import { Link } from "react-router-dom"; // Navigation ke liye
import { Button } from "../components/ui/button"; // Custom button
import { Home, ArrowLeft } from "lucide-react"; // Icons

// ============================================
// NOT FOUND COMPONENT
// ============================================
const NotFound = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center pt-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-md mx-auto text-center">
          {/* ============================================
              404 NUMBER - Bada number
              ============================================ */}
          <h1 className="text-8xl sm:text-9xl font-bold text-muted-foreground/30 mb-4">
            404
          </h1>

          {/* ============================================
              ERROR MESSAGE
              ============================================ */}
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Page Not Found
          </h2>

          <p className="text-muted-foreground mb-8">
            Oops! The page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </p>

          {/* ============================================
              ACTION BUTTONS - Home pe wapas jane ke liye
              ============================================ */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {/* Go Back Button */}
            <Button
              variant="outline"
              onClick={() => window.history.back()}
              className="group"
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Go Back
            </Button>

            {/* Home Button */}
            <Link to="/">
              <Button className="w-full sm:w-auto group">
                <Home className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;