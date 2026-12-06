import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'inverse' | 'glass';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#3A5A40] text-[#F7F3EC] hover:bg-[#2E4833] border border-transparent shadow-sm',
  secondary:
    'bg-[#E8DFCF] text-[#1E2A22] hover:bg-[#DFD3BF] border border-[#1E2A22]/10',
  outline:
    'bg-transparent text-[#1E2A22] border border-[#1E2A22]/22 hover:border-[#3A5A40] hover:bg-[#3A5A40]/5',
  ghost:
    'bg-transparent text-[#3A5A40] hover:bg-[#3A5A40]/8 border border-transparent',
  inverse:
    'bg-[#F7F3EC] text-[#1E2A22] hover:bg-[#E8DFCF] border border-transparent shadow-sm',
  glass:
    'bg-[#F7F3EC]/15 text-[#F7F3EC] border border-[#F7F3EC]/35 hover:bg-[#F7F3EC]/25 backdrop-blur-md',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm min-h-[40px]',
  md: 'px-5 py-2.5 text-sm font-medium min-h-[44px]',
  lg: 'px-7 py-3.5 text-[15px] font-medium min-h-[48px]',
};

export function Button(props: ButtonProps | AnchorButtonProps) {
  const { variant = 'primary', size = 'md', children, className = '', ...rest } = props;

  const baseClasses = [
    'inline-flex items-center justify-center gap-2 rounded-full font-medium',
    'whitespace-nowrap shrink-0 cursor-pointer select-none',
    'transition-all duration-200 ease-out active:scale-[0.98]',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={baseClasses} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={baseClasses} {...buttonProps}>
      {children}
    </button>
  );
}
