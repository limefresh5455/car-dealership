import { Button } from "../../components/ui/button";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo3.png";

export function Header({ onLogout }) {
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-header flex items-center justify-between px-6 border-b border-border">
      <div
        className="px-4 py-3 rounded-md cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        <img
          src={logo}
          alt="dealer ai"
          className="h-12 w-auto"
        />
      </div>

      <Button
        variant="destructive"
        onClick={onLogout}
        className="text-foreground gap-2 text-white"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </Button>
    </header>
  );
}
