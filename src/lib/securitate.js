/**
 * SCRIPT JAVASCRIPT 1 - securitate.js
 * Funcționalitate: verifică dacă un URL este suspect (phishing) pe baza unor pattern-uri.
 * Toate mesajele sunt în limba română, cu diacritice.
 */

export const DOMENII_SUSPECTE = [
  "bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly",
];

export const TLD_SUSPECTE = [
  ".xyz", ".top", ".club", ".work", ".loan", ".win", ".bid",
];

export const CUVINTE_PERICULOASE = [
  "login", "signin", "verify", "account", "secure", "update", "confirm", "banking",
];

export function analizeazaUrl(url) {
  const indicatori = [];
  let scor = 0;

  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.toLowerCase();

    if (parsed.protocol !== "https:") {
      scor += 20;
      indicatori.push("Protocol nesigur (http în loc de https)");
    }

    if (DOMENII_SUSPECTE.includes(hostname)) {
      scor += 15;
      indicatori.push("Domeniu de scurtare linkuri (posibil ascundere)");
    }

    const tldSuspect = TLD_SUSPECTE.find((tld) => hostname.endsWith(tld));
    if (tldSuspect) {
      scor += 15;
      indicatori.push(`Domeniu suspect: ${tldSuspect}`);
    }

    const urlLower = url.toLowerCase();
    const cuvinteGasite = CUVINTE_PERICULOASE.filter((c) => urlLower.includes(c));
    if (cuvinteGasite.length > 0) {
      scor += 10 * cuvinteGasite.length;
      indicatori.push(`Cuvinte periculoase: ${cuvinteGasite.join(", ")}`);
    }

    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (ipRegex.test(hostname)) {
      scor += 25;
      indicatori.push("Adresă IP directă în loc de domeniu");
    }

    scor = Math.min(100, Math.max(0, scor));

    let nivel = "Link sigur";
    let mesaj = "URL-ul pare relativ sigur. Verifică mereu adresa site-ului.";
    let culoare = "success";

    if (scor >= 50) {
      nivel = "Link suspect – risc ridicat";
      mesaj = "ATENȚIE! Acest link are semne de alertă. Nu dați clic.";
      culoare = "critical";
    } else if (scor >= 20) {
      nivel = "Link cu risc mediu";
      mesaj = "Linkul conține elemente suspicioase. Accesați cu precauție.";
      culoare = "warning";
    }

    return { scor, nivel, mesaj, culoare, indicatori };
  } catch (e) {
    return {
      scor: 100,
      nivel: "URL invalid",
      mesaj: "Adresa web introdusă nu este validă.",
      culoare: "critical",
      indicatori: ["URL malformat"],
    };
  }
}
