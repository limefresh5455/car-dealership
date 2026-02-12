import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DealerForm } from '../components/dealer/DealerForm';
import { useDealers } from '../hooks/useDealer';
import { useToast } from '../hooks/useToast.jsx';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

export function AddDealer() {
  const navigate = useNavigate();
  const { createDealer } = useDealers();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (payload) => {
    setIsLoading(true);
    try {
      await createDealer(payload);

      toast({
        title: "Success",
        description: "Dealer has been created successfully.",
        variant: "success",
      });

      navigate("/dashboard");
    } catch (error) {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to create dealer",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in px-4 sm:px-0">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/dashboard')}
          className="w-fit gap-2 text-muted-foreground hover:text-foreground -ml-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">New Dealer Setup</h1>
      </div>

      <div className="bg-card rounded-xl p-4 sm:p-8 border border-border/50 shadow-sm">
        <DealerForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}
