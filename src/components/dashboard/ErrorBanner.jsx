import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { AlertTriangle } from 'lucide-react';

export function ErrorBanner({ total_records }) {
  const navigate = useNavigate();

  const handleViewLogs = () => {
    navigate('/dashboard/error-logs');
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          className="
            gap-2
            border-destructive
            text-destructive
            hover:bg-transparent
            hover:text-destructive
          "
        >
          <AlertTriangle className="h-4 w-4" />
          <span>Current Errors: {total_records}</span>
        </Button>
      </div>
      <Button variant="outline" onClick={handleViewLogs}>
        View Error Log
      </Button>
    </div>
  );
}