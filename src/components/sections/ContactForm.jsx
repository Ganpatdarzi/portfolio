import { useRef, useState } from 'react';
import { AlertCircle, Check, Loader2, Send } from 'lucide-react';
import { FORMSPREE_ID } from '../../data/site';
import Button from '../design-system/Button';
import GlassPanel from '../design-system/GlassPanel';

const FIELD_CLASS =
  'w-full px-5 py-4 rounded-md bg-elevated/70 border surface-border text-ink placeholder:text-muted/70 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/30 transition-colors';

export default function ContactForm() {
  const formRef = useRef(null);
  const [formStatus, setFormStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = formRef.current || event.currentTarget;
    const formData = new FormData(form);
    if (formData.get('_gotcha')) return;

    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setFormStatus({ type: 'success', message: "✅ Message sent successfully! I'll reply soon." });
        form.reset();
      } else {
        setFormStatus({ type: 'error', message: '❌ Failed to send. Please try again.' });
      }
    } catch {
      setFormStatus({ type: 'error', message: '❌ Network error. Please check your connection.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <GlassPanel className="p-6 sm:p-8">
      <form ref={formRef} onSubmit={handleSubmit}>
        <input type="hidden" name="_subject" value="Portfolio Contact" />
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="space-y-4">
          <div>
            <label htmlFor="contact-name" className="sr-only">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Your Name"
              className={FIELD_CLASS}
              required
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="sr-only">Your Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Your Email Address"
              className={FIELD_CLASS}
              required
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="sr-only">Write your message here...</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              rows="5"
              className={`${FIELD_CLASS} resize-y`}
              required
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          leftIcon={isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          className="w-full mt-6 py-4 font-semibold"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </Button>

        {formStatus && (
          <p
            role="status"
            aria-live="polite"
            className={`mt-4 text-center text-sm font-medium flex items-center justify-center gap-2 ${
              formStatus.type === 'success' ? 'text-primary' : 'text-red-400'
            }`}
          >
            {formStatus.type === 'success' ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
            )}
            {formStatus.message}
          </p>
        )}
      </form>
    </GlassPanel>
  );
}
