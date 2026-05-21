'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Modal,
  Badge,
  Button,
  Avatar,
  Input,
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  Kbd,
  cn,
} from '@/components/ui';
import { Search, ArrowUp, ArrowDown, ExternalLink } from 'lucide-react';
import { useDemoToast } from '@/hooks/useApp';

interface EntityDetailModalProps {
  item: Record<string, unknown> | null;
  open: boolean;
  onClose: () => void;
  title: string;
}

export function EntityDetailModal({ item, open, onClose, title }: EntityDetailModalProps) {
  const { show: showToast } = useDemoToast();

  const formatValue = (key: string, value: unknown): React.ReactNode => {
    if (value === null || value === undefined) return '-';

    // Date formatting
    if (key.toLowerCase().includes('date') && typeof value === 'string' && !isNaN(new Date(value).getTime())) {
      return new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    // Currency/Number formatting (example, adjust for specific needs)
    if ((key.toLowerCase().includes('amount') || key.toLowerCase().includes('value')) && typeof value === 'number') {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
    }
    // Status badge for a 'status' field
    if (key.toLowerCase() === 'status' && typeof value === 'string') {
      let variant: 'info' | 'success' | 'warning' | 'default' | 'danger' = 'default';
      let color: 'text-zinc-600' | 'text-emerald-600' | 'text-amber-600' | 'text-red-600' = 'text-zinc-600';
      if (value === 'completed' || value === 'active' || value === 'approved' || value === 'open') {
        variant = 'success';
        color = 'text-emerald-600';
      } else if (value === 'pending' || value === 'in_progress') {
        variant = 'warning';
        color = 'text-amber-600';
      } else if (value === 'archived' || value === 'cancelled' || value === 'blocked') {
        variant = 'default';
        color = 'text-zinc-600';
      } else if (value === 'failed' || value === 'declined') {
        variant = 'danger';
        color = 'text-red-600';
      }
      return <Badge variant={variant} className={cn('capitalize', color)}>{String(value).replace(/_/g, ' ')}</Badge>;
    }

    // Default string representation
    return String(value);
  };

  const handleApprove = () => {
    showToast(`${item?.clientName || 'Item'} approved!`, 'success');
    onClose();
  };

  const handleArchive = () => {
    showToast(`${item?.clientName || 'Item'} archived.`, 'info');
    onClose();
  };

  const handleDelete = () => {
    showToast(`${item?.clientName || 'Item'} deleted.`, 'error');
    onClose();
  };

  if (!item) return null;

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-zinc-900">{title} Details</h3>
        {item.status && (
          <Badge
            variant={
              item.status === 'completed' || item.status === 'active' || item.status === 'approved'
                ? 'success'
                : item.status === 'pending' || item.status === 'in_progress'
                ? 'warning'
                : item.status === 'archived' || item.status === 'cancelled'
                ? 'default'
                : 'danger'
            }
            className="capitalize"
          >
            {String(item.status).replace(/_/g, ' ')}
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm mb-6">
        {Object.entries(item).map(([key, value]) => {
          if (key === 'id') return null; // Skip ID
          return (
            <div key={key} className="flex flex-col">
              <span className="font-medium text-zinc-600 capitalize">
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}:
              </span>
              <span className="text-zinc-900 break-words">{formatValue(key, value)}</span>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 justify-end pt-4 border-t border-zinc-100">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        <Button variant="secondary" onClick={handleArchive}>
          Archive
        </Button>
        <Button variant="danger" onClick={handleDelete}>
          Delete
        </Button>
        <Button variant="primary" className="bg-emerald-600 hover:bg-emerald-700" onClick={handleApprove}>
          Approve
        </Button>
      </div>
    </Modal>
  );
}

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onConfirm: () => void;
  confirmLabel?: string;
  variant?: 'danger' | 'info';
}

export function ConfirmModal({
  open,
  onClose,
  title,
  message,
  onConfirm,
  confirmLabel = 'Confirm',
  variant = 'info',
}: ConfirmModalProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-zinc-600 mb-6">{message}</p>
      <div className="flex gap-3 justify-end">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant={variant === 'danger' ? 'danger' : 'primary'}
          className={variant === 'danger' ? 'hover:bg-red-700' : 'bg-zinc-900 hover:bg-zinc-700'}
          onClick={handleConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: Array<{ label: string; href: string; icon?: React.ReactNode; description?: string }>;
}

export function CommandPalette({ open, onClose, items }: CommandPaletteProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filteredItems, setFilteredItems] = useState(items);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setSearchTerm('');
      setFilteredItems(items);
      setActiveIndex(-1);
      setTimeout(() => inputRef.current?.focus(), 50); // Auto-focus with a slight delay
    }
  }, [open, items]);

  useEffect(() => {
    if (searchTerm === '') {
      setFilteredItems(items);
    } else {
      setFilteredItems(
        items.filter(
          (item) =>
            item.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
        )
      );
    }
    setActiveIndex(-1); // Reset active index on search term change
  }, [searchTerm, items]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!open) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeIndex > -1 && filteredItems[activeIndex]) {
          router.push(filteredItems[activeIndex].href);
          onClose();
        }
      }
    },
    [open, filteredItems, activeIndex, router, onClose]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  if (!open) return null;

  return (
    <Modal open={open} onClose={onClose} title="Command Palette" closeOnEscape={true} className="p-0 max-w-lg w-full">
      <Command className="rounded-xl border border-zinc-200 shadow-lg bg-white">
        <CommandInput
          ref={inputRef}
          placeholder="Search for pages, tasks, clients..."
          value={searchTerm}
          onValueChange={setSearchTerm}
          className="h-12 focus:ring-0 focus:border-0 border-0 rounded-t-xl"
          icon={<Search className="h-4 w-4 text-zinc-400" />}
        />
        <CommandList className="max-h-[min(50vh,300px)] overflow-auto">
          {filteredItems.length === 0 && (
            <CommandEmpty className="py-6 text-center text-sm text-zinc-600">No results found.</CommandEmpty>
          )}
          <CommandGroup heading="Suggestions">
            {filteredItems.map((item, index) => (
              <CommandItem
                key={item.href}
                value={item.label}
                onSelect={() => {
                  router.push(item.href);
                  onClose();
                }}
                className={cn(
                  'flex items-center gap-2 p-2 px-4 text-zinc-700 hover:bg-zinc-50 cursor-pointer',
                  index === activeIndex && 'bg-zinc-100'
                )}
              >
                {item.icon}
                <div className="flex flex-col">
                  <span>{item.label}</span>
                  {item.description && <span className="text-xs text-zinc-400">{item.description}</span>}
                </div>
                <ExternalLink className="ml-auto h-4 w-4 text-zinc-400" />
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
        <div className="p-3 flex items-center justify-between border-t border-zinc-100 bg-zinc-50 rounded-b-xl text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            <span>Navigate</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>↩</Kbd>
            <span>Select</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>esc</Kbd>
            <span>Close</span>
          </div>
        </div>
      </Command>
    </Modal>
  );
}