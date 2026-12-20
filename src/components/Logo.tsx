import hbPedeLogo from '@/assets/hb-pede-logo.svg';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ size = 'md', showText = true }) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-24',
    xl: 'h-40',
  };

  return (
    <div className="flex items-center gap-2">
      <img
        src={hbPedeLogo}
        alt="HB Pede Logo"
        className={`${sizeClasses[size]} object-contain`}
      />
    </div>
  );
};

export default Logo;
