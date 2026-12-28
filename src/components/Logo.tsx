import { LOGO_SRC } from "../data";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "h-14 w-auto" }: LogoProps) {
  return (
    <img
      src={LOGO_SRC}
      alt="H2 Bulldozing"
      className={className}
      width={220}
      height={88}
    />
  );
}
