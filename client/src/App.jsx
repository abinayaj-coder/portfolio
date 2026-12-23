import { useState, useEffect } from "react";
import { profile, skills, projects, experience, extras, about, stats, services } from "./data.js";

// 3D tilt that follows the mouse
const tilt = {
  onPointerMove(e) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(700px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg)`;
  },
  onPointerLeave(e) { e.currentTarget.style.transform = ""; },
};

const faces = ["React", "Node.js", "MongoDB", "Express", "Next.js", "MySQL"];

function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent. Thank you.");
    } catch {
      setStatus(`Message not sent. Please email ${profile.email}.`);
    }
    setSending(false);
  }

  return (
    <form onSubmit={send}>
      <label>Name<input name="name" required maxLength="100" /></label>
      <label>Email<input name="email" type="email" required maxLength="200" /></label>
      <label>Message<textarea name="message" rows="5" required maxLength="2000" /></label>
      <button className="btn" disabled={sending}>{sending ? "Sending..." : "Send message"}</button>
      <p role="status">{status}</p>
    </form>
  );
}

export default function App() {
  // Reveal content as it scrolls into view
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          io.unobserve(e.target);
        }
      });
    });
    document.querySelectorAll("section > *").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <nav>
        <a className="logo" href="#home">Abinaya J</a>
        <div className="links">
          {["Home", "About", "Services", "Projects", "Experience", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
          ))}
        </div>
        <a className="btn" href="#contact">Hire me</a>
      </nav>

      <header id="home">
        <div>
          <p className="muted">Hi, I am {profile.name}</p>
          <h1>Full-stack developer</h1>
          <p>{profile.intro}</p>
          <p className="row">
            <a className="btn" href="#contact">Hire me</a>
            <a className="btn ghost" href="/resume.pdf" download>Download CV</a>
            {extras.github && <a href={extras.github}>GitHub</a>}
            {extras.linkedin && <a href={extras.linkedin}>LinkedIn</a>}
          </p>
          <ul className="stats">
            {stats.map(([n, t]) => <li key={t}><b>{n}</b>{t}</li>)}
          </ul>
        </div>
        <div className="stage">
          {extras.photo ? (
            <img src={extras.photo} alt={profile.name} {...tilt} />
          ) : (
            <div className="cube" aria-hidden="true">
              {faces.map((f) => <span key={f}>{f}</span>)}
            </div>
          )}
        </div>
      </header>

      <main>
        <section id="about">
          <h2>About me</h2>
          <p className="wide">{about}</p>
          <p className="muted">B.E. Computer Science and Engineering, Dr. Sivanthi Aditanar College of Engineering (2018 to 2022), CGPA 8.5/10. English and Tamil.</p>
        </section>

        <section id="services">
          <h2>Services</h2>
          <div className="grid">
            {services.map(([t, d]) => <article key={t} {...tilt}><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article key={p.name} {...tilt}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <a href={p.url} target="_blank" rel="noreferrer">Visit site</a>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="grid">
            {Object.entries(skills).map(([k, v]) => <article key={k}><h3>{k}</h3><p>{v}</p></article>)}
          </div>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          {experience.map((x) => (
            <div className="job" key={x.place}>
              <h3>{x.role}, {x.place}</h3>
              <p className="muted">{x.when}</p>
              <ul>{x.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </section>

        <section id="contact">
          <h2>Contact me</h2>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a><br />{profile.phone}</p>
          <Contact />
        </section>
      </main>
    </>
  );
}