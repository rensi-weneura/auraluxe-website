"use client";

import { useState } from "react";
import Image from "next/image";
import leftAccentImg from "../../image/contact1.jpg";
import rightAccentImg from "../../image/contact2.jpg";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section className="section-light contact-section pb-50" aria-labelledby="contact-heading">
      <div className="container mx-auto px-4">
        <div className="contact-hero">
          <div className="contact-float contact-float--left" aria-hidden="true">
            <Image
              src={leftAccentImg}
              alt=""
              fill
              sizes="184px"
              className="contact-float-img"
            />
          </div>

          <div className="contact-float contact-float--right" aria-hidden="true">
            <Image
              src={rightAccentImg}
              alt=""
              fill
              sizes="152px"
              className="contact-float-img"
            />
          </div>

          <p className="contact-eyebrow">Contact Our Studio</p>
          <h1 id="contact-heading" className="contact-title">
            Timeless Spaces Await. Get Started Today!
          </h1>
          <p className="contact-lead">
            Reach out to our studio team to discuss curated decor, custom
            pieces, or styling for your home.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="contact-grid">
            <div className="contact-field">
              <label htmlFor="firstName" className="contact-label">
                First Name *
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                required
                value={form.firstName}
                onChange={handleChange}
                placeholder="Jane"
                className="contact-input"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="lastName" className="contact-label">
                Last Name
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Smith"
                className="contact-input"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="email" className="contact-label">
                Your Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jane@auraluxe.com"
                className="contact-input"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="phone" className="contact-label">
                Your Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 (555) 234-5678"
                className="contact-input"
              />
            </div>

            <div className="contact-field contact-field--full">
              <label htmlFor="message" className="contact-label">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Write your text..."
                className="contact-textarea"
              />
            </div>
          </div>

          <div className="contact-submit-wrap">
            <button type="submit" className="contact-submit">
              Submit
            </button>
          </div>

          {submitted && (
            <p className="contact-status" role="status">
              Thank you for reaching out. Our AURA studio team will reply shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
