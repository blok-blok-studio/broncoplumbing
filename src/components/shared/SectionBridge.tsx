type BridgeVariant =
  | "light-to-dark"
  | "dark-to-light"
  | "light-to-elevated"
  | "elevated-to-dark"
  | "dark-to-blue"
  | "blue-to-light"
  | "light-to-dark-final";

const CLASS_MAP: Record<BridgeVariant, string> = {
  "light-to-dark": "bridge-light-to-dark",
  "dark-to-light": "bridge-dark-to-light",
  "light-to-elevated": "bridge-light-to-elevated",
  "elevated-to-dark": "bridge-elevated-to-dark",
  "dark-to-blue": "bridge-dark-to-blue",
  "blue-to-light": "bridge-blue-to-light",
  "light-to-dark-final": "bridge-light-to-dark-final",
};

export function SectionBridge({ variant }: { variant: BridgeVariant }) {
  return <div className={CLASS_MAP[variant]} aria-hidden="true" />;
}
