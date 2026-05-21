'use client';

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowDown, ArrowUp, X, LoaderCircle, Search, Calendar, ClipboardList, LayoutDashboard, FileText } from 'lucide-react';
import Link from 'next/link';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  href?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onClick,
  className,
  href,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-50';
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-5 py-2.5 text-lg',
  };
  const variantStyles = {
    primary: 'bg-zinc-900 text-white hover:bg-zinc-700 focus:ring-zinc-900',
    secondary: 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200 focus:ring-zinc-900 border border-zinc-200',
    outline: 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 focus:ring-zinc-900',
    ghost: 'text-zinc-700 hover:bg-zinc-50 focus:ring-zinc-900',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
  };
  const disabledStyles = 'opacity-50 cursor-not-allowed';

  const content = (
    <>
      {loading && <LoaderCircle className="h-4 w-4 animate-spin mr-2" />}
      {children}
    </>
  );

  const classes = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    (disabled || loading) && disabledStyles,
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('bg-white border border-zinc-200 rounded-xl shadow-sm', className)}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('px-6 py-4 border-b border-zinc-200', className)}>{children}</div>;
}

export function CardTitle({ className, children }: { className?: string; children: React.ReactNode }) {
  return <h3 className={cn('text-lg font-bold text-zinc-900 tracking-tight', className)}>{children}</h3>;
}

export function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('p-6', className)}>{children}</div>;
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variantStyles = {
    default: 'bg-zinc-100 text-zinc-700',
    success: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
    warning: 'bg-amber-50 text-amber-600 border border-amber-200',
    error: 'bg-red-50 text-red-600 border border-red-200',
    info: 'bg-blue-50 text-blue-600 border border-blue-200',
    purple: 'bg-purple-50 text-purple-600 border border-purple-200',
  };

  return (
    <span className={cn('inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium', variantStyles[variant], className)}>
      {children}
    </span>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  as?: 'input' | 'textarea';
}

export function Input({ label, placeholder, value, onChange, error, type = 'text', icon, disabled, className, as = 'input', ...props }: InputProps) {
  const inputId = React.useId();
  const inputClasses = cn(
    'flex h-10 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-900 disabled:cursor-not-allowed disabled:bg-zinc-50',
    icon && 'pl-10',
    error && 'border-red-500 focus:ring-red-500',
    className
  );

  const Component = as;

  return (
    <div className="relative">
      {label && (
        <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-zinc-700">
          {label}
        </label>
      )}
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">
          {label ? <div className="mt-6">{icon}</div> : <div>{icon}</div>}
        </div>
      )}
      <Component
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={inputClasses}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <LoaderCircle className={cn('h-5 w-5 animate-spin text-zinc-900', className)} />
  );
}

interface AvatarProps {
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  const initials = name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
  const colorMap = [
    'bg-red-200 text-red-800', 'bg-blue-200 text-blue-800', 'bg-green-200 text-green-800',
    'bg-purple-200 text-purple-800', 'bg-yellow-200 text-yellow-800', 'bg-indigo-200 text-indigo-800',
  ];
  const colorIndex = initials.charCodeAt(0) % colorMap.length;
  const bgColor = colorMap[colorIndex];

  const sizeStyles = {
    xs: 'h-6 w-6 text-xs',
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-12 w-12 text-lg',
  };

  return (
    <div className={cn('relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full items-center justify-center font-medium', sizeStyles[size], bgColor, className)}>
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">{initials}</span>
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  sparkline?: number[];
}

export function StatCard({ title, value, change, changeType = 'neutral', icon, sparkline }: StatCardProps) {
  const changeColor = {
    up: 'text-emerald-600',
    down: 'text-red-500',
    neutral: 'text-zinc-500',
  };

  const SparklineSVG = ({ data }: { data: number[] }) => {
    if (data.length < 2) return null;

    const width = 40;
    const height = 20;
    const padding = 2;

    const max = Math.max(...data);
    const min = Math.min(...data);

    const scaleX = (idx: number) => (idx / (data.length - 1)) * (width - 2 * padding) + padding;
    const scaleY = (val: number) => {
      if (max === min) return height / 2; // Handle flat line
      return height - ((val - min) / (max - min)) * (height - 2 * padding) - padding;
    };

    const points = data.map((val, idx) => `${scaleX(idx)},${scaleY(val)}`).join(' ');

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="ml-2">
        <polyline
          fill="none"
          stroke="#6366f1" // Indigo-500
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  return (
    <Card className="p-4 flex flex-col justify-between h-full">
      <div className="flex items-start justify-between">
        <h4 className="text-sm font-medium text-zinc-500">{title}</h4>
        {icon && <div className="text-zinc-400">{icon}</div>}
      </div>
      <div className="mt-2 flex items-end justify-between">
        <p className="text-2xl font-bold text-zinc-900">{value}</p>
        {sparkline && <SparklineSVG data={sparkline} />}
      </div>
      {change && (
        <div className="mt-1 flex items-center text-sm">
          {changeType === 'up' && <ArrowUp className={cn('h-4 w-4 mr-1', changeColor.up)} />}
          {changeType === 'down' && <ArrowDown className={cn('h-4 w-4 mr-1', changeColor.down)} />}
          <span className={changeColor[changeType]}>{change}</span>
          <span className="ml-1 text-zinc-500">vs. last week</span>
        </div>
      )}
    </Card>
  );
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export function Modal({ open, onClose, title, children, size = 'md' }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleEscape = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleEscape);
    } else {
      document.removeEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, handleEscape]);

  if (!open) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div
        ref={ref}
        className={cn('bg-white rounded-2xl shadow-xl animate-slideup w-full', sizeClasses[size])}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
          <h3 id="modal-title" className="text-lg font-bold text-zinc-900 tracking-tight">
            {title}
          </h3>
          <Button variant="ghost" size="sm" onClick={onClose} className="p-1">
            <X className="h-5 w-5 text-zinc-500 hover:text-zinc-700" />
            <span className="sr-only">Close</span>
          </Button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="p-3 rounded-xl bg-zinc-100 text-zinc-500 mb-4">
        {React.cloneElement(icon as React.ReactElement, { className: "h-8 w-8" })}
      </div>
      <h3 className="text-lg font-bold text-zinc-900 tracking-tight mb-2">{title}</h3>
      <p className="text-zinc-600 max-w-sm mb-6">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}

interface TableProps<T> {
  columns: Array<{ key: string; label: string; render?: (row: T) => React.ReactNode }>;
  data: T[];
  onRowClick?: (row: T) => void;
}

export function Table<T extends { id: string }>({ columns, data, onRowClick }: TableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 shadow-sm">
      <table className="min-w-full divide-y divide-zinc-200">
        <thead className="bg-zinc-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-zinc-200">
          {data.map((row, rowIndex) => (
            <tr
              key={row.id}
              className={cn(
                'group',
                onRowClick && 'cursor-pointer hover:bg-zinc-50 transition-colors',
                rowIndex % 2 === 0 ? 'bg-white' : 'bg-zinc-50'
              )}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((column) => (
                <td
                  key={`${row.id}-${column.key}`}
                  className="px-6 py-4 whitespace-nowrap text-sm text-zinc-700"
                >
                  {column.render ? column.render(row) : (row as any)[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}