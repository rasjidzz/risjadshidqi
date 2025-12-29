const storageKey = "theme";
const root = document.documentElement;

function apply(mode: "light" | "dark") {
  if (mode === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
}

function init() {
  try {
    const saved = localStorage.getItem(storageKey) as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const mode: "light" | "dark" = saved ?? (prefersDark ? "dark" : "light");
    apply(mode);
    // Debug
    console.debug("[theme-toggle] init ->", mode);
  } catch (err) {
    console.warn("[theme-toggle] init error", err);
  }
}

function toggle() {
  const next: "light" | "dark" = root.classList.contains("dark") ? "light" : "dark";
  apply(next);
  try {
    localStorage.setItem(storageKey, next);
  } catch {}
  // Debug
  console.debug("[theme-toggle] toggle ->", next);
}

// Terapkan tema segera saat modul dimuat
init();

// Event delegation: tetap jalan walau DOM berubah/HMR
function onActivate(e: Event) {
  const target = e.target as HTMLElement | null;
  if (target?.closest("#theme-toggle")) {
    toggle();
  }
}

document.addEventListener("click", onActivate);
document.addEventListener("keyup", (e) => {
  const el = (e.target as HTMLElement | null)?.closest("#theme-toggle") as HTMLButtonElement | null;
  if (el && (e as KeyboardEvent).key === "Enter") toggle();
});
// Tambahan untuk perangkat touch
document.addEventListener("pointerup", onActivate);

export {};
