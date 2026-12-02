import type { ReactNode } from "react";
import { clsx } from "./util";

export interface ToggleChipProps {
  /** Whether the chip is on. */
  pressed: boolean;
  /** Fired with the next pressed state. */
  onChange?: (pressed: boolean) => void;
  /** Leading icon; callers usually swap it for an "off" variant. */
  icon?: ReactNode;
  /** Visible label. */
  label: string;
  disabled?: boolean;
  title?: string;
  className?: string;
}

/** On/off chip with a leading icon and a mini switch — a single toggle
 *  button (`aria-pressed`). Group several for multi-select inputs. */
export const ToggleChip = ({
  pressed,
  onChange,
  icon,
  label,
  disabled,
  title,
  className,
}: ToggleChipProps) => (
  <button
    type="button"
    aria-pressed={pressed}
    disabled={disabled}
    title={title}
    className={clsx("ds-chip", pressed && "ds-chip--on", className)}
    onClick={() => onChange?.(!pressed)}
  >
    {icon && <span className="ds-chip__icon">{icon}</span>}
    <span className="ds-chip__label">{label}</span>
    <span className="ds-chip__switch" aria-hidden />
  </button>
);
