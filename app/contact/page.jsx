"use client";
import { useState } from "react";
import Image from "next/image";
import emailjs from "emailjs-com";
import { siteConfig } from "../../data/metaData";

const hours = [
  ["Monday to Friday", "9 am to 9 pm"],
  ["Saturday", "9 am to 6 pm"],
  ["Sunday", "9 am to 4 pm"],
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState({ sending: false, success: false, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ sending: true, success: false, error: null });

    emailjs.send(
      "service_dt0wm0g",
      "template_pwg94dg",
      formData,
      'nx8l8Db3kmBQLw3R7'
    ).then(
      () => {
        setStatus({ sending: false, success: true, error: null });
        setFormData({ name: "", contact: "", email: "", subject: "", message: "" });
      },
      () => {
        setStatus({ sending: false, success: false, error: "Your message was not sent. Please try again, or call or WhatsApp us." });
      }
    );
  };

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? "textarea" : "input";
    return (
      <div>
        <label htmlFor={`contact-${name}`} className="mb-2 block font-medium">{label}</label>
        <Tag
          id={`contact-${name}`}
          name={name}
          required
          value={formData[name]}
          onChange={handleChange}
          className="field-input"
          {...props}
        />
      </div>
    );
  };

  return (
    <div className="grid lg:grid-cols-12">
      <section className="wrap py-10 lg:col-span-6 lg:py-16">
        <div>
          <p lang="hi" className="font-display t-head hindi">संपर्क</p>
          <h1 className="font-display t-hero">Contact us</h1>
        </div>
        <p className="t-lead mt-6 max-w-[40ch]">
          Ask about admission, classes or exams. For a quick answer, call or WhatsApp us.
        </p>
        <address className="mt-10 space-y-2 not-italic">
          <a href={`tel:${siteConfig.phone}`} className="font-display t-sub block hover:underline">+91 93103 95103</a>
          <a href={`mailto:${siteConfig.email}`} className="font-display t-sub block break-all hover:underline">{siteConfig.email}</a>
        </address>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a className="btn" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
          <a className="link font-semibold" href="https://t.me/tamashabhawanmusic" target="_blank" rel="noopener noreferrer">Telegram channel</a>
        </div>
        <h2 className="mt-14 text-xl font-semibold">Hours in Delhi</h2>
        <dl className="mt-4 max-w-md space-y-2">
          {hours.map(([day, time]) => (
            <div key={day} className="flex justify-between gap-6">
              <dt>{day}</dt>
              <dd className="tabular-nums">{time}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap bg-haldi py-12 lg:col-span-6 lg:py-16">
        <h2 className="font-display t-head">Write to us</h2>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {field("name", "Your name", { autoComplete: "name" })}
            {field("contact", "Phone number", { type: "tel", autoComplete: "tel" })}
            {field("email", "Email", { type: "email", autoComplete: "email" })}
            {field("subject", "Subject", { placeholder: "Admission, exam or fees" })}
          </div>
          {field("message", "Message", { rows: 6, placeholder: "What you have learned so far, and what you want to study" })}
          <button type="submit" disabled={status.sending} className="btn w-full sm:w-auto">
            {status.sending ? "Sending" : "Send message"}
          </button>
          <p role="status" className="font-semibold">
            {status.success && "Message sent. We will reply soon."}
            {status.error}
          </p>
        </form>
      </section>

      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[5/2] lg:col-span-12">
        <Image
          src="/images/ragamala/dhanashri.jpg"
          alt="Detail of Dhanashri Ragini: a rider on a white horse arrives with three attendants"
          fill
          sizes="100vw"
          className="object-cover object-[50%_88%]"
        />
      </div>
    </div>
  );
};

export default Contact;
