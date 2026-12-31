import Button from '@components/Button/Button';

import { useState, useRef, type ChangeEvent, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { useTranslation } from 'react-i18next';

import styles from './ContactSection.module.scss';

interface ContactData {
  name: string;
  email: string;
  message: string;
  _honey: string; // The Honeypot field
}

export default function ContactSection() {
  const { t } = useTranslation();

  const form = useRef<HTMLFormElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);

  const [status, setStatus] = useState<string>('');
  const [formData, setFormData] = useState<ContactData>({
    name: '',
    email: '',
    message: '',
    _honey: '' 
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot check
    if (formData._honey) {
      console.warn("Bot detected.");
      setStatus("contact.success"); 
      return;
    }

    if (!form.current) return;

    if (formData.name.trim() === '' || formData.message.trim() === '') return;

    setStatus("contact.sending");

    emailjs.sendForm(
      'service_57vrrtb', 
      'template_lmjjqpv', 
      form.current, 
      'YkglMNSzDoUkOmfpv'
    )
    .then(() => {
        setStatus("contact.success");
        setFormData({ name: '', email: '', message: '', _honey: '' });
    })
    .catch((error) => {
        console.error('EmailJS Error:', error);
        setStatus("contact.fail");
    });
  };

  return (
    <div className={styles["contact"]}>
      <form ref={form} onSubmit={sendEmail} className={styles.form}>
        
        {/* HONEYPOT - Hidden from users */}
        <div style={{ display: 'none' }} aria-hidden="true">
          <input 
            type="text" 
            name="_honey" 
            value={formData._honey} 
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="name">{t("contact.name")}</label>
          <input type="text" name="name" id="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder={t("contact.nameExample")} required />
        </div>

        <div className={styles.field}>
          <label htmlFor="email">{t("contact.mail")}</label>
          <input type="email" name="email" id="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder={t("contact.mailExample")} required />
        </div>

        <div className={styles.field}>
          <label htmlFor="message">{t("contact.message")}</label>
          <textarea name="message" id="message" autoComplete="off" value={formData.message} onChange={handleChange} placeholder={t("contact.messageExample")} required />
        </div>

        <Button type="submit" ref={submitButton} disabled={formData.name.trim() === '' || !isValidEmail(formData.email.trim()) || formData.message.trim() === '' || status === 'contact.sending'}>
          <p>{t("contact.send")}</p>
        </Button>
        
        {status && <p className={`${styles.status} ${status === 'contact.fail' ? styles.failed : ''}`} role="status" aria-live="polite">{t(status)}</p>}
      </form>
    </div>
  );
}