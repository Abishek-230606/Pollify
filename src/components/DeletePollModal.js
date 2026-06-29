import React from 'react';
import { Trash2 } from 'lucide-react';

// DeletePollModal component
export default function DeletePollModal({ isOpen, poll, onClose, onConfirm }) {
  if (!isOpen || !poll) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative z-10 w-full max-w-sm rounded-[28px] border border-gray-200 bg-white p-6 shadow-2xl text-center animate-fade-in">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-[26px] bg-red-50">
          <Trash2 className="h-6 w-6 text-red-500" />
        </div>

        <h3 className="text-xl font-semibold text-charcoal mb-2">
          Delete Poll?
        </h3>

        <p className="mx-auto max-w-[320px] text-sm leading-6 text-muted mb-6">
          This will permanently delete <strong className="text-charcoal font-semibold">"{poll.question}"</strong> and all its votes. This action cannot be undone.
        </p>

        <div className="flex gap-3 w-full">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-2xl border border-gray-200 bg-white py-3 text-sm font-semibold text-charcoal transition duration-150 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-2xl bg-red-500 py-3 text-sm font-semibold text-white shadow-sm transition duration-150 hover:bg-red-600"
          >
            Delete Poll
          </button>
        </div>
      </div>
    </div>
  );
}
