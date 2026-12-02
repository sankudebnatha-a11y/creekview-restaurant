"use client";
import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function BookingForm() {
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage("");
    const form = new FormData(e.currentTarget);
    const payload = {
      customer_name: String(form.get("name")||"").trim(),
      phone: String(form.get("phone")||"").trim(),
      booking_date: String(form.get("date")||""),
      booking_time: String(form.get("time")||""),
      guests: Number(form.get("guests")||0),
      special_request: String(form.get("request")||"").trim()
    };
    if (!payload.customer_name || !payload.phone || !payload.booking_date || !payload.booking_time || payload.guests < 1) {
      setMessage("Please complete all required fields."); setBusy(false); return;
    }
    const { error } = await supabase.from("bookings").insert(payload);
    setBusy(false);
    if (error) setMessage("Sorry, your request could not be submitted. Please call the restaurant.");
    else { e.currentTarget.reset(); setMessage("Your booking request has been received. We will contact you to confirm."); }
  }
  return <form className="formCard" onSubmit={submit}><div className="formRow"><label>Your Name<input name="name" required placeholder="Full name"/></label><label>Phone Number<input name="phone" required inputMode="tel" placeholder="Mobile number"/></label></div><div className="formRow"><label>Date<input name="date" type="date" required min={new Date().toISOString().slice(0,10)}/></label><label>Time<input name="time" type="time" required/></label></div><div className="formRow"><label>Number of Guests<input name="guests" type="number" min="1" max="100" required defaultValue="2"/></label><label>Special Request<input name="request" placeholder="Optional"/></label></div><button className="button" disabled={busy}>{busy ? "Sending…" : "Send Booking Request"}</button>{message && <p className="formMessage" role="status">{message}</p>}<small className="muted">Submitting a request does not guarantee a confirmed reservation.</small></form>;
}
