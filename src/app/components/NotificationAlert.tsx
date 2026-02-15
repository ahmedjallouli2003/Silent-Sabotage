import { AlertCircle, Info, CheckCircle2, X } from 'lucide-react';
import { SeverityLevel } from '../types';
import { Card } from './ui/card';

interface NotificationAlertProps {
  type: 'critical' | 'medium' | 'info' | 'success';
  title: string;
  message: string;
  onDismiss?: () => void;
}

export function NotificationAlert({ type, title, message, onDismiss }: NotificationAlertProps) {
  const styles = {
    critical: {
      bg: 'bg-red-500/10',
      border: 'border-red-500/50',
      text: 'text-red-400',
      icon: AlertCircle,
    },
    medium: {
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/50',
      text: 'text-orange-400',
      icon: AlertCircle,
    },
    info: {
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/50',
      text: 'text-blue-400',
      icon: Info,
    },
    success: {
      bg: 'bg-green-500/10',
      border: 'border-green-500/50',
      text: 'text-green-400',
      icon: CheckCircle2,
    },
  };

  const style = styles[type];
  const Icon = style.icon;

  return (
    <Card className={`${style.bg} border ${style.border} p-4 animate-in slide-in-from-top-5 duration-300`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 ${style.text} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <h4 className={`${style.text} font-semibold text-sm mb-1`}>{title}</h4>
          <p className="text-slate-300 text-sm">{message}</p>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </Card>
  );
}
