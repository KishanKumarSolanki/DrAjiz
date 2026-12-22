import { useState } from 'react';

const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT ||
  'https://script.google.com/macros/s/AKfycbzkDS3aw2CADHF4SMI3EbdKyEDd60KNTeyiSQv-DxGlPInNBfjQqh_5DzEZZ9d_Z8Hl_Q/exec';

const getLocalDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function BookingModal({ open, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    concern: '',
    date: '',
    slot: 'Morning',
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = formData.name.trim();
    const numericAge = parseInt(formData.age, 10);
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName) {
      setFormError('Please enter your name or first name.');
      return;
    }
    if (Number.isNaN(numericAge) || numericAge < 24 || numericAge > 55) {
      setFormError('Age must be between 24 and 55.');
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(trimmedPhone)) {
      setFormError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!formData.concern) {
      setFormError('Please select your main concern.');
      return;
    }
    if (!formData.date || formData.date < getLocalDate()) {
      setFormError('Please select a consultation date that is today or later.');
      return;
    }

    setIsSubmitting(true);

    try {
      if (!FORM_ENDPOINT) {
        throw new Error('Booking form is not connected yet. Please add the Apps Script Web App URL.');
      }

      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: trimmedName,
          age: numericAge,
          phone: trimmedPhone,
          concern: formData.concern,
          date: formData.date,
          slot: formData.slot,
          source: 'modal',
          page: window.location.href,
          submittedAt: new Date().toISOString(),
        }),
      });

      const rawText = await response.text();
      let result = null;
      try {
        result = rawText ? JSON.parse(rawText) : null;
      } catch {
        result = null;
      }

      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || 'Unable to save the booking.');
      }

      setFormSuccess(true);
    } catch (error) {
      setFormError(
        error instanceof Error && error.message
          ? error.message
          : 'Something went wrong. Please try again or message us on WhatsApp.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setFormSuccess(false);
    setFormError('');
    setFormData({ name: '', age: '', phone: '', concern: '', date: '', slot: 'Morning' });
    onClose();
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-6 py-4 bg-brand-mint border-b border-brand-teal/15">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
              100% Confidential
            </div>
            <h3
              id="booking-modal-title"
              className="font-display font-extrabold text-lg text-brand-ink"
            >
              Book your 30-minute consultation
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 rounded-full bg-white text-slate-500 hover:text-brand-ink border border-slate-200 flex items-center justify-center cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {!formSuccess ? (
            <form onSubmit={handleBookingSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-brand-ink mb-1.5"
                  >
                    Name (or first name) *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    maxLength={100}
                    value={formData.name}
                    onChange={handleInputChange('name')}
                    placeholder="e.g., Rahul"
                    className="field w-full px-4 py-3 rounded-xl border border-slate-300 text-base text-brand-ink"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-age"
                    className="block text-xs font-semibold text-brand-ink mb-1.5"
                  >
                    Age (24–55) *
                  </label>
                  <input
                    id="booking-age"
                    type="number"
                    inputMode="numeric"
                    min="24"
                    max="55"
                    value={formData.age}
                    onChange={handleInputChange('age')}
                    placeholder="e.g., 32"
                    className="field w-full px-4 py-3 rounded-xl border border-slate-300 text-base text-brand-ink"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-semibold text-brand-ink mb-1.5"
                >
                  WhatsApp number *
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-slate-300 bg-slate-100 text-slate-600 text-sm font-semibold">
                    +91
                  </span>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleInputChange('phone')}
                    placeholder="10-digit number"
                    className="field w-full px-4 py-3 rounded-r-xl border border-slate-300 text-base text-brand-ink"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-concern"
                  className="block text-xs font-semibold text-brand-ink mb-1.5"
                >
                  Main concern *
                </label>
                <select
                  id="booking-concern"
                  aria-label="Main concern"
                  value={formData.concern}
                  onChange={handleInputChange('concern')}
                  className="field w-full px-4 py-3 rounded-xl border border-slate-300 text-base text-brand-ink bg-white"
                >
                  <option value="">Select</option>
                  <option>Erectile Dysfunction (ED)</option>
                  <option>Premature Ejaculation (PE)</option>
                  <option>Performance Anxiety</option>
                  <option>Difficulty maintaining an erection</option>
                  <option>Both ED &amp; PE</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold text-brand-ink mb-1.5"
                >
                  Preferred consultation date *
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={getLocalDate()}
                  required
                  value={formData.date}
                  onChange={handleInputChange('date')}
                  className="field w-full px-4 py-3 rounded-xl border border-slate-300 text-base text-brand-ink"
                />
              </div>

              <div>
                <span
                  id="booking-slot-label"
                  className="block text-xs font-semibold text-brand-ink mb-1.5"
                >
                  Preferred time *
                </span>
                <div
                  role="radiogroup"
                  aria-labelledby="booking-slot-label"
                  className="grid grid-cols-3 gap-2.5"
                >
                  {['Morning', 'Afternoon', 'Evening'].map((slot) => (
                    <label key={slot} className="chip cursor-pointer">
                      <input
                        type="radio"
                        name="slot"
                        value={slot}
                        checked={formData.slot === slot}
                        onChange={handleInputChange('slot')}
                        className="sr-only"
                      />
                      <div className="text-center py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-brand-body transition-colors">
                        {slot}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {formError && (
                <div className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 font-medium">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn btn-primary w-full font-display font-bold text-base py-4 rounded-xl ${
                  isSubmitting ? 'opacity-70' : ''
                }`}
              >
                {isSubmitting ? 'Submitting...' : 'Book My Private 30-Min Consultation'}
              </button>
              <p className="text-center text-[11px] text-slate-500">
                🔒 Confidential &bull; No spam &bull; 1:1 consultation
              </p>
            </form>
          ) : (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-brand-mint text-brand-teal flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="font-display font-extrabold text-xl text-brand-ink">
                Request received
              </h4>
              <p className="text-sm text-brand-body mt-2">
                We&apos;ll message you privately on WhatsApp to confirm your slot.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-5 px-6 py-3 rounded-xl bg-brand-teal text-white text-sm font-semibold cursor-pointer hover:bg-brand-tealDark transition-colors"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
