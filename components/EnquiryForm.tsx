
'use client';

import { useState, useRef } from 'react';
import type {PublicCourse} from '../lib/public-courses';
import { site } from '../data/site';
import { englishProgramme } from '../data/philosophy';

export default function EnquiryForm({
  initialCourse = '', courses
}: {
  initialCourse?: string; courses:PublicCourse[]
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [course, setCourse] = useState(
    initialCourse === englishProgramme ||
    courses.some(c => c.name === initialCourse)
      ? initialCourse
      : 'Not decided'
  );

  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [website, setWebsite] = useState('');
  const submitting = useRef(false);

  async function send(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (submitting.current) return;

    const submitter = (
      e.nativeEvent as SubmitEvent
    ).submitter as HTMLButtonElement | null;

    const action = submitter?.value || 'database';

    if (!name.trim() || !phone.trim() || !consent) {
      setStatus('Please complete all required fields.');
      return;
    }

    const text = `Pragya Academy course enquiry
Name: ${name.trim()}
Phone: ${phone.trim()}
Email: ${email.trim() || 'Not provided'}
Programme: ${course}
Message: ${message.trim() || 'Please share admission details.'}`;

    if (action === 'email') {
      window.location.href =
        `mailto:${site.email}?subject=${encodeURIComponent(
          'Pragya Academy course enquiry'
        )}&body=${encodeURIComponent(text)}`;

      setStatus(
        'Your email draft has been prepared. Please send it from your email application.'
      );
      return;
    }

    if (action === 'whatsapp') {
      window.open(
        `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
        '_blank',
        'noopener,noreferrer'
      );

      setStatus(
        'WhatsApp has been opened. Review the message and press Send.'
      );
      return;
    }

    submitting.current = true;
    setLoading(true);
    setStatus('Submitting your enquiry...');

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          full_name: name.trim(),
          mobile: phone.trim(),
          email: email.trim(),
          programme: course,
          message: message.trim(),
          consent: consent,
          website: website
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to submit enquiry.'
        );
      }

      setStatus(
        'Thank you! Your enquiry has been received. Our admissions team will contact you shortly.'
      );

      setName('');
      setPhone('');
      setEmail('');
      setCourse('Not decided');
      setMessage('');
      setConsent(false);

    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  return (
    <form className="enquiry-form" onSubmit={send}>

      <h2>Start a conversation.</h2>

      <p>
        Tell us a little about yourself and the
        programme you are interested in.
      </p>

      <label>
        Full name *
        <input
          required
          maxLength={100}
          value={name}
          onChange={e => setName(e.target.value)}
          autoComplete="name"
          placeholder="Your name"
        />
      </label>

      <label>
        Mobile number *
        <input
          required
          type="tel"
          pattern="[+]?[0-9 ]{10,18}"
          maxLength={20}
          value={phone}
          onChange={e => setPhone(e.target.value)}
          autoComplete="tel"
          placeholder="Your phone number"
        />
      </label>

      <label>
        Email address (optional)
        <input
          type="email"
          maxLength={150}
          value={email}
          onChange={e => setEmail(e.target.value)}
          autoComplete="email"
          placeholder="you@example.com"
        />
      </label>

      <label>
        Interested programme
        <select
          value={course}
          onChange={e => setCourse(e.target.value)}
        >
          <option>Not decided</option>
          <option>{englishProgramme}</option>

          {courses.map(c => (
            <option key={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        What would you like to know?
        <textarea
          maxLength={600}
          rows={4}
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Batch schedule, course details, career guidance..."
        />
      </label>

      <label className="consent">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={e => setConsent(e.target.checked)}
        />
        <span>
          I agree to Pragya Academy collecting and
          using these details to respond to my enquiry.
        </span>
      </label>
      <div style={{ display: 'none' }} aria-hidden="true">
  <label>
    Website
    <input
      type="text"
      name="website"
      value={website}
      onChange={e => setWebsite(e.target.value)}
      tabIndex={-1}
      autoComplete="off"
    />
  </label>
</div>

      <div className="form-buttons">

        <button
          className="gold-button"
          type="submit"
          value="database"
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Submit Enquiry'}
        </button>

        <button
          className="outline-button"
          type="submit"
          value="whatsapp"
          disabled={loading}
        >
          Continue to WhatsApp ↗
        </button>

        <button
          className="outline-button"
          type="submit"
          value="email"
          disabled={loading}
        >
          Open email draft ↗
        </button>

      </div>

      <p className="form-note">
        When you select Submit Enquiry, your details
        will be stored in our database for admission
        assistance and follow-up. WhatsApp and email
        are alternative contact options.
      </p>

      <p
        aria-live="polite"
        className="form-status"
      >
        {status}
      </p>

    </form>
  );
}
