import Link from "next/link";
import BookingForm from "./ui/BookingForm";
import { supabase } from "@/lib/supabase";

export const revalidate = 0;

export default async function Home() {
  const [{ data: settings }, { data: events }, { data: menu }] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    supabase.from("events").select("*").eq("is_published", true).order("event_date", { ascending: true }).limit(6),
    supabase.from("menu_items").select("*").eq("is_available", true).order("category").limit(30)
  ]);
  const name = settings?.restaurant_name || "CREEKVIEW Lawns & Restaurant";
  const location = settings?.location || "Mumbai, Thane";
  return <main>
    <nav className="nav wrap"><a className="brand" href="#top">{name}</a><div className="navlinks"><a href="#menu">Menu</a><a href="#events">Live Events</a><a href="#booking">Book a Table</a><Link href="/admin">Admin</Link></div></nav>
    <section className="hero" id="top" style={settings?.hero_image_url ? { backgroundImage: `linear-gradient(90deg,rgba(13,19,16,.82),rgba(13,19,16,.22)),url(${settings.hero_image_url})` } : undefined}><div className="heroShade"/><div className="heroContent wrap"><p className="eyebrow">GOOD FOOD · GREAT MOMENTS</p><h1>{name}</h1><p className="heroSub">A place for memorable meals, celebrations and live entertainment.</p><p className="location">{location}</p><a className="button" href="#booking">Reserve Your Table</a></div></section>
    <section className="intro wrap"><p className="eyebrow">WELCOME TO CREEKVIEW</p><h2>Make every gathering special.</h2><p>Join us for delicious food, warm hospitality and memorable live-singing evenings. Browse our menu or reserve your table below.</p></section>
    <section className="section soft" id="menu"><div className="wrap"><div className="sectionHead"><div><p className="eyebrow">FRESHLY PREPARED</p><h2>Our Menu</h2></div><span className="muted">A taste for every occasion</span></div>
      {menu?.length ? <div className="menuGrid">{menu.map((m:any)=><article className="menuCard" key={m.id}>{m.image_url ? <img src={m.image_url} alt={m.name}/> : <div className="foodPlaceholder">CREEKVIEW</div>}<div className="menuInfo"><small>{m.category}</small><h3>{m.name}</h3><p>{m.description}</p><b>₹{m.price}</b></div></article>)}</div> : <p className="empty">Our menu is being updated. Please check back soon.</p>}
    </div></section>
    <section className="section wrap" id="events"><div className="sectionHead"><div><p className="eyebrow">MUSIC · MOMENTS · MEMORIES</p><h2>Live Events</h2></div></div>
      {events?.length ? <div className="eventGrid">{events.map((e:any)=><article className="eventCard" key={e.id}>{e.image_url && <img src={e.image_url} alt={e.title}/>}<div className="eventInfo"><small>{new Date(e.event_date+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}{e.event_time ? ` · ${e.event_time}` : ""}</small><h3>{e.title}</h3><p>{e.description}</p>{e.artist && <b>{e.artist}</b>}</div></article>)}</div> : <p className="empty">New live-singing events will be announced here.</p>}
    </section>
    <section className="section bookingSection" id="booking"><div className="wrap bookingGrid"><div><p className="eyebrow">YOUR TABLE IS WAITING</p><h2>Book a Table</h2><p>Send your booking request online. Our team will contact you to confirm availability.</p><p className="muted">{location}</p></div><BookingForm/></div></section>
    <footer className="footer"><div className="wrap footerInner"><div><b>{name}</b><p>{location}</p></div><p>© {new Date().getFullYear()} {name}. All rights reserved.</p><Link href="/admin">Admin Login</Link></div></footer>
  </main>;
}
