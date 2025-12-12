import { Mail, MessageCircle, Link, Database } from 'lucide-react';
import type { FC } from 'react';

export const ConnectorIcon: FC<{ type?: string; className?: string }> = ({ type, className = '' }) => {
  const t = (type || '').toLowerCase();
  if (t.includes('email') || t === 'email') return <Mail className={className} />;
  if (t.includes('sms') || t === 'sms') return <MessageCircle className={className} />;
  if (t.includes('webhook') || t === 'webhook' || t === 'http') return <Link className={className} />;
  if (t.includes('db') || t.includes('database') || t === 'database') return <Database className={className} />;
  return <Link className={className} />;
};
