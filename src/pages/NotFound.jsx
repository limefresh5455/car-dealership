import { useLocation, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error("404 Error: Route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-24 text-center sm:py-32 lg:px-8">
      <div className="relative">
        <div className="absolute -top-12 left-1/2 -z-10 -translate-x-1/2 blur-3xl" aria-hidden="true">
          <div className="aspect-[1155/678] w-[30rem] bg-gradient-to-tr from-primary to-secondary opacity-20" />
        </div>

        <p className="text-6xl font-black text-primary">404</p>
        
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Page not found
        </h1>
        
        <p className="mt-6 text-base leading-7 text-muted-foreground max-w-md mx-auto">
          Sorry, we couldn’t find the page you’re looking for. It might have been moved or the URL might be incorrect.
        </p>

        <div className="mt-10 flex items-center justify-center gap-x-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-all active:scale-95"
          >
            <ArrowLeft size={18} />
            Go back
          </button>
          
          <Link
            to="/"
            className="flex items-center gap-2 rounded-md border border-input bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent hover:text-accent-foreground transition-all"
          >
            <Home size={18} />
            Home
          </Link>
        </div>

        <div className="mt-12 text-sm text-muted-foreground/60 italic">
          Lost at: <span className="font-mono">{location.pathname}</span>
        </div>
      </div>
    </div>
  );
};

export default NotFound;