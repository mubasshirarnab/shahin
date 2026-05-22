"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { FiLinkedin, FiGithub } from 'react-icons/fi';
import styles from './Contact.module.css';

const contactDetails = [
  { icon: Mail,    label: "Email",    value: "shahinoshinsc@gmail.com", href: "mailto:shahinoshinsc@gmail.com" },
  { icon: Phone,   label: "Phone",    value: "+880 1319 312217",        href: "tel:+8801319312217" },
  { icon: MapPin,  label: "Location", value: "Dhaka, Bangladesh",       href: "#" },
];

export default function Contact() {
  const [form, setForm]   = useState({ name: '', email: '', message: '' });
  const [sent, setSent]   = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>

        {/* ── Header ── */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.subLabel}>08 &mdash; Get In Touch</p>
          <h2 className={styles.mainTitle}>CONTACT</h2>
        </motion.div>

        <div className={styles.layout}>

          {/* ── Left — info ── */}
          <motion.div
            className={styles.infoSide}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className={styles.tagline}>
              Let&apos;s build something<br/>
              <span className={styles.taglineGrad}>extraordinary.</span>
            </p>

            <p className={styles.bio}>
              Open for full-time roles, freelance projects, or a simple
              coffee chat. Drop me a message and I&apos;ll get back to you.
            </p>

            <div className={styles.detailList}>
              {contactDetails.map(({ icon: Icon, label, value, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  className={styles.detailRow}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i + 0.3 }}
                >
                  <span className={styles.detailIcon}><Icon size={16} /></span>
                  <div>
                    <p className={styles.detailLabel}>{label}</p>
                    <p className={styles.detailValue}>{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className={styles.socials}>
              <a href="https://www.linkedin.com/in/shahin-chowdhury-2a0109246/"
                 target="_blank" rel="noopener noreferrer"
                 className={styles.socialBtn} aria-label="LinkedIn">
                <FiLinkedin size={19} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer"
                 className={styles.socialBtn} aria-label="GitHub">
                <FiGithub size={19} />
              </a>
            </div>
          </motion.div>

          {/* ── Right — form ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className={styles.formCard}>
              <div className={styles.formGlowBorder} />

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="name">Name</label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="Your name"
                      className={styles.input}
                      value={form.name} onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="email">Email</label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="your@email.com"
                      className={styles.input}
                      value={form.email} onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor="message">Message</label>
                  <textarea
                    id="message" name="message" required rows={5}
                    placeholder="Tell me about your project or idea…"
                    className={styles.textarea}
                    value={form.message} onChange={handleChange}
                  />
                </div>

                <button type="submit" className={styles.sendBtn} disabled={sent}>
                  {sent
                    ? <span className={styles.sentTxt}>✓ Message sent!</span>
                    : <><Send size={16} /> Send Message</>
                  }
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
