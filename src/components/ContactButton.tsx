import LiquidGlassButton from './LiquidGlassButton';

const DEFAULT_TELEGRAM_URL = 'https://t.me/alexxx_199';

interface ContactButtonProps {
  className?: string;
  href?: string;
  label?: string;
}

export default function ContactButton({ className, href, label }: ContactButtonProps) {
  return (
    <LiquidGlassButton
      href={href ?? DEFAULT_TELEGRAM_URL}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label ?? 'Обсудить проект'}
    </LiquidGlassButton>
  );
}
