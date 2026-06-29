import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { toast } from 'sonner';

// CreatePollModal component
export default function CreatePollModal({ isOpen, onClose, onCreate }) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '']); // Default with 3 options

  // Do not render anything if the modal is closed
  if (!isOpen) return null;

  // Add another option input (up to 6)
  const addOption = () => {
    if (options.length < 6) {
      setOptions([...options, '']);
    } else {
      toast.error('You can add up to 6 options only.');
    }
  };

  // Remove an option input (must keep at least 3)
  const removeOption = (indexToRemove) => {
    if (options.length > 3) {
      setOptions(options.filter((_, index) => index !== indexToRemove));
    } else {
      toast.error('A poll must have at least 3 options.');
    }
  };

  // Handle option input change
  const handleOptionChange = (index, value) => {
    const updatedOptions = [...options];
    updatedOptions[index] = value;
    setOptions(updatedOptions);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!question.trim()) {
      toast.error('Please enter a poll question.');
      return;
    }

    // Filter out empty options
    const filteredOptions = options.map((opt) => opt.trim()).filter((opt) => opt !== '');

    if (filteredOptions.length < 3) {
      toast.error('Please provide at least 3 options.');
      return;
    }

    // Call the parent's create function
    onCreate({
      question: question.trim(),
      options: filteredOptions,
    });

    // Reset state & close
    setQuestion('');
    setOptions(['', '', '']);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Semi-transparent backdrop overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Box */}
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl border border-gray-100 z-10 overflow-hidden animate-fade-in">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-xl font-bold text-charcoal">Create New Poll</h3>
          <button 
            onClick={onClose}
            className="p-1 text-muted hover:text-charcoal hover:bg-gray-100 rounded-full transition duration-150"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Question input */}
          <div>
            <label className="block text-sm font-semibold text-charcoal mb-2" htmlFor="question">
              Question
            </label>
            <input
              id="question"
              type="text"
              placeholder="What is your question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-lightBg text-charcoal focus:outline-none focus:border-primary focus:bg-white transition duration-150"
            />
          </div>

          {/* Options input list */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-charcoal">
                Options
              </label>
              <span className="text-xs text-muted">
                {options.length} / 6 options
              </span>
            </div>
            
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {options.map((option, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder={`Option ${index + 1}`}
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 bg-lightBg text-charcoal focus:outline-none focus:border-primary focus:bg-white transition duration-150 text-sm"
                  />
                  {options.length > 3 && (
                    <button
                      type="button"
                      onClick={() => removeOption(index)}
                      className="p-2 text-muted hover:text-danger hover:bg-red-50 rounded-lg transition duration-150"
                      aria-label="Remove option"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Add another option button */}
            {options.length < 6 && (
              <button
                type="button"
                onClick={addOption}
                className="mt-3 w-full border border-dashed border-gray-300 hover:border-primary text-muted hover:text-primary py-2.5 rounded-lg font-medium transition duration-150 text-sm flex items-center justify-center gap-1 bg-white hover:bg-purple-50 hover:bg-opacity-20"
              >
                <Plus className="w-4 h-4" />
                Add another option
              </button>
            )}
          </div>

          {/* Modal Footer / Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-gray-200 hover:bg-gray-50 text-muted rounded-lg text-sm font-semibold transition duration-150"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-primary hover:bg-opacity-90 text-white rounded-lg text-sm font-semibold shadow-sm transition duration-150"
            >
              Create Poll
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
