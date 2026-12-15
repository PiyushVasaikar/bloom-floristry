import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { BouquetSpec } from '../data/bouquets';

export interface BloomCartItem {
  cartId: string;
  bouquet: BouquetSpec;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BloomCartItem[];
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemove: (cartId: string) => void;
  onClear: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [placed, setPlaced] = useState(false);

  if (!isOpen) return null;

  const total = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  const handleCheckout = () => {
    setPlaced(true);
    setTimeout(() => {
      onClear();
      setPlaced(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
      <aside className="relative z-10 flex h-full w-full max-w-[420px] flex-col bg-[#1B090E] text-white shadow-2xl border-l border-white/10">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#F9D2DA]" />
            <h2 className="text-[11px] font-bold tracking-[0.24em] uppercase">
              YOUR BOUQUET BAG
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {placed ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="h-14 w-14 text-[#F9D2DA] mb-4" />
              <h3 className="font-serif-editorial italic text-4xl mb-2">
                In Full Bloom
              </h3>
              <p className="text-xs text-white/65 max-w-[260px]">
                Our florists are hand-tying your stems with silk ribbon now.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-8 w-8 text-white/30 mb-3" />
              <p className="font-serif-editorial text-2xl text-white/85 mb-1">
                Your bag is empty
              </p>
              <p className="text-xs text-white/50">
                Select a signature bouquet to begin.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.cartId}
                  className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                >
                  <div
                    className="flex h-20 w-16 shrink-0 items-center justify-center rounded-xl p-1"
                    style={{ background: item.bouquet.theme.cardBg }}
                  >
                    <img
                      src={item.bouquet.bouquetImage}
                      alt={item.bouquet.name}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-serif-editorial text-lg font-semibold leading-tight">
                          {item.bouquet.name}
                        </h4>
                        <p className="text-[11px] text-white/55 mt-0.5">{item.sizeLabel}</p>
                      </div>
                      <button
                        onClick={() => onRemove(item.cartId)}
                        className="text-white/35 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-2 py-0.5">
                        <button
                          onClick={() => onUpdateQty(item.cartId, -1)}
                          className="p-1 cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono-tech text-[11px]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(item.cartId, 1)}
                          className="p-1 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-mono-tech text-xs font-bold">
                        ${item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !placed && (
          <div className="border-t border-white/10 bg-[#140509] px-6 py-5">
            <div className="flex justify-between text-sm font-bold mb-4">
              <span>Total</span>
              <span className="font-mono-tech">${total}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full rounded-full bg-[#F9D2DA] py-3.5 text-[11px] font-bold tracking-[0.2em] uppercase text-[#2B0308] hover:scale-[1.02] transition-transform cursor-pointer"
            >
              COMPLETE ORDER — ${total}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
