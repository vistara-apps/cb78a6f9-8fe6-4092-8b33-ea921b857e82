import { cn } from '../lib/utils';

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  variant?: 'standard';
  color?: string;
}

export function ProgressBar({ 
  value, 
  max = 100, 
  className, 
  variant = 'standard',
  color = 'bg-primary'
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={cn('w-full bg-muted rounded-full h-2', className)}>
      <div
        className={cn('h-2 rounded-full transition-all duration-300', color)}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
