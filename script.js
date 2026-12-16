"use strict";

const API = "https://jsonplaceholder.typicode.com";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Content ---------- */
const services = [
  ["Wedding Planning", "plan", "A complete planning direction for a considered wedding in Gulshan or across Dhaka."],
  ["Venue Selection", "venue", "Thoughtful venue guidance shaped around your guest list, style and celebration."],
  ["Vendor Coordination", "vendor", "A trusted network of vendors brought together with clarity and care."],
  ["Day Coordination", "day", "Quiet, capable oversight so you can remain present for every meaningful moment."],
  ["Budget Management", "budget", "Clear financial guidance that protects your priorities throughout planning."],
  ["Reception Planning", "reception", "A polished reception experience designed around your guests and your story."],
  ["Photography Coordination", "photo", "Photographers and videographers chosen, briefed and scheduled around your key moments."],
  ["Corporate and Brand Events", "corporate", "Galas, launches and private dinners planned with the same calm precision."]
];
const skills = [
  ["Event design and styling", 95], ["Budget and vendor negotiation", 90], ["Guest and logistics management", 88],
  ["Day-of coordination", 92], ["Client communication", 94], ["Corporate event production", 82]
];
const gallery = [[3, "Garden Nikah"], [1, "Bridal portrait"], [2, "Table styling"], [2, "Invitation suite"], [2, "Reception hall"],
  [2, "Wedding favours"], [4, "Banquet setting"], [2, "Place setting"]];

/* ---------- Navigation ---------- */
const nav = $("#nav"), toggle = $("#navToggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
$$("#nav a:not(.dd-btn)").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
}));
$("#year").textContent = new Date().getFullYear();

/* ---------- Render: services, gallery, skills ---------- */
$("#serviceGrid").innerHTML = services.map(([t, img, d], i) =>
  `<article class="card" id="service-${i}"><div class="ph" style="--img:url(images/${img}.jpg)" role="img" aria-label="${t}"></div>
   <div class="body"><h3>${t}</h3><p>${d}</p></div></article>`).join("");
$("#serviceMenu").innerHTML = services.map(([t], i) => `<li><a href="#service-${i}">${t}</a></li>`).join("");
$("#footServices").innerHTML = services.slice(0, 4).map(([t], i) => `<li><a href="#service-${i}">${t}</a></li>`).join("");
$("#qService").insertAdjacentHTML("beforeend", services.map(([t]) => `<option>${t}</option>`).join(""));

$("#mosaic").innerHTML = gallery.map(([span, cap], i) =>
  `<figure class="tile ph" style="grid-column:span ${span};margin:0;--img:url(images/g${i + 1}.jpg)"><span>${cap}</span></figure>`).join("");

$("#skillList").innerHTML = skills.map(([n, p]) =>
  `<div><div class="skill-top"><span>${n}</span><span>${p}%</span></div>
   <div class="bar" role="img" aria-label="${n} ${p} percent"><span data-w="${p}"></span></div></div>`).join("");
new IntersectionObserver((entries, obs) => entries.forEach(e => {
  if (e.isIntersecting) { $$(".bar span").forEach(b => b.style.width = b.dataset.w + "%"); obs.disconnect(); }
}), { threshold: .2 }).observe($("#about"));

/* ---------- Testimonials ---------- */
const clients = [
  { name: "Nusrat Rahman", role: "Bride", city: "Gulshan",
    quote: "Bridal Bliss shaped our Gulshan wedding with remarkable calm and precision. From venue selection to the final reception details, every decision felt considered." },
  { name: "Arif and Samira", role: "Wedding Couple", city: "Dhaka",
    quote: "The vendor coordination was exceptional. Bridal Bliss brought our Dhaka celebration together beautifully and allowed us to be fully present with our families." },
  { name: "Farhana Chowdhury", role: "Bride", city: "Banani",
    quote: "Our reception design felt personal rather than prescribed. Bridal Bliss understood the atmosphere we wanted and translated it into a graceful evening." }
];
$("#reviews").innerHTML = clients.map((c, i) => `<article class="review ${i === 0 ? "feature" : ""}">
  <div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p>${esc(c.quote)}</p>
  <div class="who"><span class="avatar">${esc(c.name[0])}</span><div><strong>${esc(c.name)}</strong>${esc(c.role)}, ${esc(c.city)}</div></div></article>`).join("");
$("#tNote").hidden = true;

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* ---------- Client-side authentication (demo, localStorage) ---------- */
async function hash(text) {
  if (window.crypto && crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 5381; for (const c of text) h = (h * 33) ^ c.charCodeAt(0);
  return String(h >>> 0);
}
const ICON_IN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
const ICON_OUT = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
let mode = "login";
const dlg = $("#authDialog");
function setMode(m) {
  mode = m;
  $("#authTitle").textContent = m === "login" ? "Log in" : "Create account";
  $("#authSubmit").textContent = m === "login" ? "Log in" : "Create account";
  $("#authSwitch").textContent = m === "login" ? "New here? Create an account" : "Have an account? Log in";
  $("#aPass").autocomplete = m === "login" ? "current-password" : "new-password";
  $("#authErr").textContent = "";
}
function openAuth() { setMode("login"); $("#authForm").reset(); dlg.showModal(); }
$("#authSwitch").addEventListener("click", () => setMode(mode === "login" ? "signup" : "login"));
$("#authClose").addEventListener("click", () => dlg.close());
$("#dashLogin").addEventListener("click", openAuth);
$("#authBtn").addEventListener("click", () => { if (store.get("session")) { store.set("session", null); refreshAuth(); } else openAuth(); });
$("#authForm").addEventListener("submit", async e => {
  e.preventDefault();
  const user = $("#aUser").value.trim().toLowerCase(), pass = $("#aPass").value, err = $("#authErr");
  if (user.length < 3) return (err.textContent = "Username must be at least 3 characters.");
  if (pass.length < 6) return (err.textContent = "Password must be at least 6 characters.");
  const users = store.get("users", {}), h = await hash(pass);
  if (mode === "signup") {
    if (users[user]) return (err.textContent = "That username is taken. Choose another or log in.");
    users[user] = h; store.set("users", users);
  } else if (users[user] !== h) return (err.textContent = "Username or password is incorrect.");
  store.set("session", user); dlg.close(); refreshAuth();
});
function refreshAuth() {
  const user = store.get("session");
  const b = $("#authBtn");
  b.innerHTML = (user ? ICON_OUT : ICON_IN) + `<span class="auth-label">${user ? "Log out" : "Log in"}</span>`;
  b.setAttribute("aria-label", user ? "Log out" : "Log in");
  $("#dashLocked").hidden = !!user;
  $("#dashApp").hidden = !user;
  if (user) { $("#dashUser").textContent = user; loadTasks(); }
}

/* ---------- CRUD checklist (REST calls + local persistence) ---------- */
// JSONPlaceholder accepts requests but doesn't save them, so tasks are also kept per user in localStorage.
let tasks = [], editingId = null;
const taskKey = () => "tasks_" + store.get("session");
const status = m => $("#apiStatus").textContent = m;
async function api(method, path, body) {
  try {
    const res = await fetch(API + path, { method, headers: { "Content-Type": "application/json; charset=UTF-8" }, body: body ? JSON.stringify(body) : undefined });
    if (!res.ok) throw new Error(res.status);
    status(`${method} ${path} succeeded.`);
  } catch { status("The server could not be reached. Your change is saved in this browser."); }
}
function loadTasks() {
  tasks = store.get(taskKey(), null) || [
    { id: 1, title: "Set budget and guest list", done: true }, { id: 2, title: "Book venue", done: false },
    { id: 3, title: "Hire photographer", done: false }, { id: 4, title: "Taste menu with caterer", done: false }];
  renderTasks();
}
function saveTasks() { store.set(taskKey(), tasks); renderTasks(); }
function renderTasks() {
  $("#taskList").innerHTML = tasks.length ? tasks.map(t => `<li class="${t.done ? "done" : ""}" data-id="${t.id}">
    <input type="checkbox" ${t.done ? "checked" : ""} aria-label="Mark done: ${esc(t.title)}"><span class="t">${esc(t.title)}</span>
    <button data-act="edit">Edit</button><button data-act="del">Delete</button></li>`).join("")
    : `<li>No tasks yet. Add your first one above.</li>`;
  const d = tasks.filter(t => t.done).length;
  $("#progress").textContent = tasks.length ? `${d} of ${tasks.length} tasks done.` : "";
}
function resetTaskForm() {
  editingId = null; $("#taskForm").reset();
  $("#taskSubmit").textContent = "Add task"; $("#taskCancel").hidden = true;
}
$("#taskForm").addEventListener("submit", async e => {
  e.preventDefault();
  const title = $("#taskInput").value.trim(); if (!title) return;
  if (editingId) {                                   // UPDATE
    const t = tasks.find(x => x.id === editingId); t.title = title; saveTasks(); resetTaskForm();
    await api("PUT", `/todos/${Math.min(t.id, 200)}`, { ...t, userId: 1 });
  } else {                                           // CREATE
    const t = { id: Date.now(), title, done: false }; tasks.push(t); saveTasks(); resetTaskForm();
    await api("POST", "/todos", { ...t, userId: 1 });
  }
});
$("#taskCancel").addEventListener("click", resetTaskForm);
$("#taskList").addEventListener("click", async e => {
  const li = e.target.closest("li[data-id]"); if (!li) return;
  const t = tasks.find(x => x.id === Number(li.dataset.id)), rid = Math.min(t.id, 200);
  if (e.target.type === "checkbox") {                // UPDATE (toggle)
    t.done = e.target.checked; saveTasks(); await api("PATCH", `/todos/${rid}`, { completed: t.done });
  } else if (e.target.dataset.act === "edit") {
    editingId = t.id; $("#taskInput").value = t.title; $("#taskInput").focus();
    $("#taskSubmit").textContent = "Save changes"; $("#taskCancel").hidden = false;
  } else if (e.target.dataset.act === "del") {       // DELETE
    tasks = tasks.filter(x => x.id !== t.id); saveTasks(); if (editingId === t.id) resetTaskForm();
    await api("DELETE", `/todos/${rid}`);
  }
});

/* ---------- Multi-step quote form: validation + POST ---------- */
const rules = {
  qName: v => v.trim().length >= 2 || "Enter your name.",
  qPhone: v => /^\+?[\d\s-]{7,}$/.test(v.trim()) || "Enter a valid phone number.",
  qEmail: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email address.",
  qService: v => v !== "" || "Choose a service.",
  qMsg: v => v.trim().length >= 10 || "Write at least 10 characters."
};
function validate(ids) {
  let ok = true;
  ids.forEach(id => {
    const r = rules[id]($("#" + id).value);
    $(`.err[data-for="${id}"]`).textContent = r === true ? "" : r;
    if (r !== true) ok = false;
  });
  return ok;
}
function showStep(n) {
  $("#step1").hidden = n !== 1; $("#step2").hidden = n !== 2;
  $("#bar2").classList.toggle("on", n === 2);
  $(n === 1 ? "#qName" : "#qDate").focus();
}
$("#nextBtn").addEventListener("click", () => { if (validate(["qName", "qPhone", "qEmail", "qService"])) showStep(2); });
$("#backBtn").addEventListener("click", () => showStep(1));

$("#quoteForm").addEventListener("submit", async e => {
  e.preventDefault();
  const msg = $("#formStatus");
  if (!validate(["qMsg"])) { msg.textContent = "Please fix the highlighted field."; return; }
  const btn = $("#quoteSubmit"); btn.disabled = true; msg.textContent = "Sending…";
  try {
    const res = await fetch(`${API}/posts`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `${$("#qService").value} quote request`, userId: 1,
        body: `${$("#qName").value} | ${$("#qPhone").value} | ${$("#qEmail").value} | ${$("#qDate").value} | ${$("#qGuests").value} guests | ${$("#qMsg").value}`
      })
    });
    if (!res.ok) throw new Error(res.status);
    msg.textContent = `Thank you, ${$("#qName").value.trim()}. Bridal Bliss has your request and will be in touch within one working day.`;
    $("#quoteForm").reset(); showStep(1);
  } catch {
    msg.textContent = "Your request could not be sent. Check your connection and try again, or email hello@bridalbliss.example.";
  } finally { btn.disabled = false; }
});

refreshAuth();