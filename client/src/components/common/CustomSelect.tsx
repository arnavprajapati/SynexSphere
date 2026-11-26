import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

const NAVY = '#1e3a5f';
const TEXT = '#374151';
const MUTED = '#9ca3af';
const BORDER = '#e5e7eb';
const INPUT_BG = '#f3f4f6';

export type SelectOption = string | { value: string; label: string };

interface CustomSelectProps {
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  borderColor?: string;
  compact?: boolean;
  variant?: 'form' | 'pill';
  prefix?: React.ReactNode;
  className?: string;
  menuClassName?: string;
}

const normalizeOption = (opt: SelectOption): { value: string; label: string } =>
  typeof opt === 'string' ? { value: opt, label: opt } : opt;

/**
 * Polished dropdown selector matching the SYNEXSPHERE UI.
 */
const CustomSelect: React.FC<CustomSelectProps> = ({
  value,
  options,
  onChange,
  onBlur,
  placeholder = 'Select an option...',
  borderColor,
  compact = false,
  variant = 'form',
  prefix,
  className = '',
  menuClassName = '',
}) => {
  const [open, setOpen] = useState(false);
  const [openUpwards, setOpenUpwards] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        if (open) {
          setOpen(false);
          onBlur?.();
        }
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open, onBlur]);

  const toggleOpen = () => {
    if (!open && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpwards(spaceBelow < 260 && rect.top > spaceBelow);
    }
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (open && menuRef.current) {
      const selectedEl = menuRef.current.querySelector('[data-selected="true"]');
      if (selectedEl instanceof HTMLElement) {
        selectedEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [open]);

  const normalized = options.map(normalizeOption);
  const selectedLabel = normalized.find((o) => o.value === value)?.label;
  const activeBorder = borderColor || (open || value ? NAVY : BORDER);

  const isPill = variant === 'pill';

  return (
    <div className={`relative ${isPill ? 'inline-block' : 'w-full'} ${className}`} ref={containerRef}>
      <button
        type="button"
        onClick={toggleOpen}
        className={
          isPill
            ? `flex items-center justify-between gap-2 bg-slate-50 hover:bg-slate-100/80 border px-3 py-1.5 rounded-xl text-xs font-bold text-[#1A3A6B] transition-all cursor-pointer outline-none ${
                open ? 'border-[#1A3A6B] ring-2 ring-[#1A3A6B]/10' : 'border-slate-200'
              }`
            : `w-full ${compact ? 'px-2.5 py-2.5 text-[12px]' : 'px-3.5 py-2.5 text-sm'} rounded-xl flex items-center justify-between gap-2 transition-all duration-150 cursor-pointer outline-none text-left`
        }
        style={
          isPill
            ? undefined
            : {
                backgroundColor: INPUT_BG,
                border: `1.5px solid ${activeBorder}`,
                color: selectedLabel ? TEXT : MUTED,
              }
        }
      >
        <span className="flex items-center gap-1.5 min-w-0 truncate">
          {prefix}
          <span className={`truncate ${selectedLabel ? (isPill ? 'font-bold text-[#1A3A6B]' : 'font-medium') : ''}`}>
            {selectedLabel || placeholder}
          </span>
        </span>
        <ChevronDown
          size={isPill ? 14 : 15}
          className={`flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          style={{ color: isPill ? '#1A3A6B' : open || value ? NAVY : MUTED }}
        />
      </button>

      {open && (
        <div
          ref={menuRef}
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className={`absolute left-0 ${
            openUpwards ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          } bg-white rounded-xl shadow-xl z-50 py-1.5 max-h-72 overflow-y-auto overscroll-contain [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${
            isPill ? 'min-w-[220px]' : 'right-0'
          } ${menuClassName}`}
          style={{ border: `1px solid ${BORDER}` }}
        >
          {normalized.map((opt) => {
            const isSelected = value === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                data-selected={isSelected ? 'true' : undefined}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                  onBlur?.();
                }}
                className="w-full text-left px-3.5 py-2 flex items-center justify-between gap-2 transition-colors duration-100 cursor-pointer hover:bg-slate-50"
                style={{
                  backgroundColor: isSelected ? `${NAVY}0d` : undefined,
                }}
              >
                <span
                  className={`${compact || isPill ? 'text-xs' : 'text-sm'} font-medium leading-snug`}
                  style={{ color: isSelected ? NAVY : TEXT }}
                >
                  {opt.label}
                </span>
                {isSelected && (
                  <Check size={14} className="flex-shrink-0" style={{ color: NAVY }} strokeWidth={2.4} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
