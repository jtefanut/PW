"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Button                                                            */
/* ------------------------------------------------------------------ */

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  disabled,
  href,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-accent text-white hover:bg-accent-hover",
    outline: "border border-border text-text-secondary hover:bg-card hover:text-text-primary hover:border-border-subtle",
    danger: "bg-critical text-white hover:bg-critical/90",
    ghost: "text-text-secondary hover:bg-card hover:text-text-primary",
  };

  const sizes = {
    sm: "px-2.5 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const baseClass = cn(
    "inline-flex items-center justify-center rounded-md font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={baseClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={baseClass} disabled={disabled} {...props}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Input                                                             */
/* ------------------------------------------------------------------ */

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ className, label, error, ...props }: InputProps) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
          {label}
        </label>
      )}
      <input
        className={cn(
          "block w-full px-3 py-2 rounded-md border bg-card text-text-primary placeholder-text-muted focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all duration-150",
          error ? "border-critical focus:ring-critical focus:border-critical" : "border-border",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-critical">{error}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Card                                                              */
/* ------------------------------------------------------------------ */

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export function Card({ children, className, header, footer }: CardProps) {
  return (
    <div className={cn("bg-card rounded-lg border border-border shadow-card", className)}>
      {header && <div className="border-b border-border-subtle px-5 py-3">{header}</div>}
      <div className="p-5">{children}</div>
      {footer && <div className="border-t border-border-subtle px-5 py-2.5">{footer}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Badge                                                             */
/* ------------------------------------------------------------------ */

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "info" | "neutral" | "critical";
}

export function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  const variants = {
    default: "bg-card text-text-secondary border border-border",
    success: "bg-success/10 text-success border border-success/20",
    warning: "bg-warning/10 text-warning border border-warning/20",
    danger: "bg-critical/10 text-critical border border-critical/20",
    info: "bg-info/10 text-info border border-info/20",
    neutral: "bg-card text-text-muted border border-border",
    critical: "bg-critical/10 text-critical border border-critical/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Select                                                            */
/* ------------------------------------------------------------------ */

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export function Select({ className, label, error, ...props }: SelectProps) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
          {label}
        </label>
      )}
      <select
        className={cn(
          "block w-full px-3 py-2 rounded-md border border-border bg-card text-text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all duration-150",
          error ? "border-critical focus:ring-critical focus:border-critical" : "",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-critical">{error}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Textarea                                                          */
/* ------------------------------------------------------------------ */

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ className, label, error, ...props }: TextareaProps) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          "block w-full px-3 py-2 rounded-md border border-border bg-card text-text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all duration-150",
          error ? "border-critical focus:ring-critical focus:border-critical" : "",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-critical">{error}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Label                                                             */
/* ------------------------------------------------------------------ */

export function Label({ children }: { children: React.ReactNode }) {
  return <span className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">{children}</span>;
}

/* ------------------------------------------------------------------ */
/*  Checkbox                                                          */
/* ------------------------------------------------------------------ */

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <input type="checkbox" className="rounded border-border bg-card text-accent focus:ring-accent" {...props} />
      {label && <span className="text-sm text-text-secondary">{label}</span>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Modal                                                             */
/* ------------------------------------------------------------------ */

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  hideFooter?: boolean;
}

export function Modal({ open, onClose, title, children, hideFooter = false }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-glass w-full max-w-2xl border border-border">
        {title && (
          <div className="border-b border-border-subtle px-5 py-3">
            <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          </div>
        )}
        <div className="p-5">{children}</div>
        {!hideFooter && (
          <div className="border-t border-border-subtle px-5 py-2.5 flex justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary">Confirm</Button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Alert                                                             */
/* ------------------------------------------------------------------ */

export interface AlertProps {
  variant?: "success" | "warning" | "error" | "info";
  title?: string;
  description?: string;
  className?: string;
}

export function Alert({ variant = "info", title, description, className }: AlertProps) {
  const variants = {
    success: "bg-success/10 border-success/20 text-success",
    warning: "bg-warning/10 border-warning/20 text-warning",
    error: "bg-critical/10 border-critical/20 text-critical",
    info: "bg-info/10 border-info/20 text-info",
  };

  const icons = {
    success: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    warning: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    info: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return (
    <div className={cn("flex items-start gap-3 p-4 rounded-lg border", variants[variant], className)}>
      {icons[variant]}
      <div>
        {title && <h4 className="font-semibold">{title}</h4>}
        {description && <p className="text-sm">{description}</p>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  EmptyState                                                        */
/* ------------------------------------------------------------------ */

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: () => void;
  actionLabel?: string;
}

export function EmptyState({ title, description, action, actionLabel }: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      <p className="text-lg font-semibold text-text-primary mb-2">{title}</p>
      {description && <p className="text-sm text-text-secondary mb-6">{description}</p>}
      {action && actionLabel && (
        <Button variant="outline" onClick={action}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
