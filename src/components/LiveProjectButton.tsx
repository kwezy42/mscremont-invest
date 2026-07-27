import LiquidGlassButton from './LiquidGlassButton';

interface LiveProjectButtonProps {
  className?: string;
  href?: string;
  onClick?: () => void;
  label?: string;
}

export default function LiveProjectButton({ className, href, onClick, label }: LiveProjectButtonProps) {
  if (onClick) {
    return (
      <LiquidGlassButton onClick={onClick} className={className}>
        {label ?? 'Смотреть проект'}
      </LiquidGlassButton>
    );
  }

  return (
    <LiquidGlassButton href={href ?? '#'} className={className}>
      {label ?? 'Смотреть проект'}
    </LiquidGlassButton>
  );
}
