import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#F6F4F0] text-[#171412] flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FF4829] mb-4">
        ERROR 404
      </p>
      <h1 className="font-display-poster text-[clamp(5rem,16vw,10rem)] text-[#171412] leading-none mb-4">
        404
      </h1>
      <p className="font-heading text-xl sm:text-2xl font-bold text-[#171412] mb-2">
        Page not found
      </p>
      <p className="text-sm sm:text-base text-[#5F5A56] max-w-md mb-8">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Button asChild variant="hero" size="lg">
        <Link to="/">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Portfolio
        </Link>
      </Button>
    </div>
  );
};

export default NotFound;
