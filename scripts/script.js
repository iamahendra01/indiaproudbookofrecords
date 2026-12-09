// Optional: paste a form service URL (Formspree, Google Apps Script, etc.) to receive registrations.
const FORM_ENDPOINT = "";
const page = (location.pathname.split("/").pop() || "index.html");
const here = page.startsWith("story-") ? "blog.html" : page;
document.querySelectorAll(".top-nav a, .bottom-nav a:not(.bottom-apply)").forEach(a => {
  const on = a.getAttribute("href") === here;
  a.classList.toggle("active", on);
  if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
});
const nav = document.querySelector(".top-nav"), btn = document.querySelector(".menu-toggle");
if (btn && nav) {
  btn.setAttribute("aria-expanded", "false");
  btn.addEventListener("click", () => btn.setAttribute("aria-expanded", nav.classList.toggle("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
}
const form = document.querySelector("form");
if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const submit = form.querySelector("button[type=submit]");
  submit.disabled = true; submit.textContent = "Submitting...";
  try {
    if (FORM_ENDPOINT) {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error("Request failed");
    } else {
      const list = JSON.parse(localStorage.getItem("registrations") || "[]");
      list.push({ ...data, date: new Date().toISOString() });
      localStorage.setItem("registrations", JSON.stringify(list));
    }
    form.outerHTML = '<div class="category-card"><h3>Thank you, your registration is submitted.</h3><p>The team will review your achievement and contact you if more details are needed.</p><a class="text-link" href="index.html">Back to home ↗</a></div>';
  } catch (err) {
    submit.disabled = false; submit.textContent = "Submit my registration";
    alert("Something went wrong. Please check your connection and try again.");
  }
});
