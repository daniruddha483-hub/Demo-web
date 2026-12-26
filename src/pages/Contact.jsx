import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const fields = [
  ["name", "Name", "text"],
  ["email", "Email", "email"],
  ["phone", "Phone number", "tel"],
  ["subject", "Subject", "text"],
  ["message", "Message", "textarea"],
];
const empty = { name: "", email: "", phone: "", subject: "", message: "" };
function check(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email))
    e.email = "Enter an email like name@example.com.";
  if (!/^\+?[\d\s-]+$/.test(v.phone) || v.phone.replace(/\D/g, "").length < 10)
    e.phone = "Enter at least 10 digits.";
  if (!v.subject.trim()) e.subject = "Enter a subject.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
}

export default function Contact() {
  const [params] = useSearchParams();
  const [values, setValues] = useState({
    ...empty,
    subject: params.get("subject") || "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const change = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setSent(false);
  };
  const submit = (e) => {
    e.preventDefault();
    const found = check(values);
    setErrors(found);
    if (!Object.keys(found).length) {
      setSent(true);
      setValues(empty);
    }
  };

  return (
    <section className="contact">
      <div>
        <h1>Contact us</h1>
        <p>
          <a href="tel:+910000012345">+91 00000 12345</a>
          <br />
          <a href="mailto:hello@oakandgrain.example">
            hello@oakandgrain.example
          </a>
        </p>
        <p>Plot 14, Timber Market Road, Sample Nagar (demo address)</p>
        <p>
          Monday to Saturday, 9:30 am to 6:30 pm
          <br />
          Sunday closed
        </p>
        <p>
          <a href="https://wa.me/910000012345" target="_blank" rel="noreferrer">
            Message us on WhatsApp (demo)
          </a>
        </p>
        <div className="map">Map placeholder: workshop location</div>
      </div>
      <form onSubmit={submit} noValidate>
        {fields.map(([key, label, type]) => {
          const props = {
            name: key,
            value: values[key],
            onChange: change,
            "aria-invalid": !!errors[key],
          };
          return (
            <label key={key}>
              {label}
              {type === "textarea" ? (
                <textarea rows="5" {...props} />
              ) : (
                <input type={type} {...props} />
              )}
              {errors[key] && <span className="error">{errors[key]}</span>}
            </label>
          );
        })}
        <button className="btn">Send Enquiry</button>
        {sent && (
          <p role="status">
            Thank you. Your enquiry passed validation. This demo does not send
            messages.
          </p>
        )}
      </form>
    </section>
  );
}
