type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <span className={className ? `brand ${className}` : "brand"}>
      <span className="mark">
        H<span>2</span>
      </span>
      <span className="brandtext">
        BULLDOZING
        <small>A HOLT FARMS COMPANY</small>
      </span>
    </span>
  );
}
