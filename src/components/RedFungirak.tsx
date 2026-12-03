"use client";
// Franja «Más de FUNGIRAK Studio»: la red de apps, juegos y sitios del Studio.
// El HTML lo genera red-fungirak/sincronizar.mjs (no editar ../lib/red-fungirak a mano).
import { useEffect } from "react";
import { RED_HTML } from "../lib/red-fungirak";

export default function RedFungirak() {
  useEffect(() => {
    const w = window as unknown as { __rfk?: number };
    if (w.__rfk) return;
    w.__rfk = 1;
    // corre el globo de descripción para que no se salga de la pantalla
    const ajustar = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.(".rfk-a");
      const t = a?.querySelector<HTMLElement>(".rfk-tip");
      if (!t) return;
      t.style.setProperty("--dx", "0px");
      t.style.display = "block";
      const c = (t.closest(".rfk") || document.documentElement).getBoundingClientRect(), m = 8, L = Math.max(c.left, 0) + m, R = Math.min(c.right, innerWidth) - m;
      let r = t.getBoundingClientRect();
      if (r.width > R - L) { t.style.width = Math.max(180, R - L) + "px"; r = t.getBoundingClientRect(); }
      const d = r.left < L ? L - r.left : r.right > R ? R - r.right : 0;
      t.style.setProperty("--dx", Math.round(d) + "px");
      t.style.display = "";
    };
    document.addEventListener("pointerover", ajustar);
    document.addEventListener("focusin", ajustar);
  }, []);
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: RED_HTML }} />;
}
