import { createContext, useContext, useEffect, useState } from "react";
import { ESERLER } from "./eserler";

const ANAHTAR = "rafim_eserler_v1";
const TEMA_ANAHTAR = "rafim_tema_v1";
const RafContext = createContext(null);

export const TEMALAR = {
  gece: {
    id: "gece",
    ad: "Gece",
    nokta: "#F59E0B",
    arkaplan: "#0B1120",
    kart: "#131D33",
    giris: "#0B1120",
    sinir: "#1E293B",
    yazi: "#F8FAFC",
    ikincilYazi: "#94A3B8",
    ucunculYazi: "#CBD5E1",
    vurgu: "#F59E0B",
    vurguYazi: "#0B1120",
    ikincilButon: "#1E293B",
    basariBg: "rgba(34,197,94,0.18)",
    basariYazi: "#4ADE80",
    devamBg: "rgba(251,191,36,0.18)",
    devamYazi: "#FBBF24",
    listeBg: "rgba(96,165,250,0.18)",
    listeYazi: "#93C5FD",
  },
  orman: {
    id: "orman",
    ad: "Orman",
    nokta: "#34D399",
    arkaplan: "#061511",
    kart: "#0D261F",
    giris: "#061511",
    sinir: "#164035",
    yazi: "#ECFDF5",
    ikincilYazi: "#94B8AC",
    ucunculYazi: "#CBE5DB",
    vurgu: "#34D399",
    vurguYazi: "#052E24",
    ikincilButon: "#164035",
    basariBg: "rgba(52,211,153,0.2)",
    basariYazi: "#6EE7B7",
    devamBg: "rgba(251,191,36,0.18)",
    devamYazi: "#FBBF24",
    listeBg: "rgba(96,165,250,0.18)",
    listeYazi: "#93C5FD",
  },
  okyanus: {
    id: "okyanus",
    ad: "Okyanus",
    nokta: "#38BDF8",
    arkaplan: "#07131E",
    kart: "#0E2236",
    giris: "#07131E",
    sinir: "#1A3A57",
    yazi: "#F0F9FF",
    ikincilYazi: "#8FB3CE",
    ucunculYazi: "#C6E0F5",
    vurgu: "#38BDF8",
    vurguYazi: "#07131E",
    ikincilButon: "#1A3A57",
    basariBg: "rgba(34,197,94,0.18)",
    basariYazi: "#4ADE80",
    devamBg: "rgba(251,191,36,0.18)",
    devamYazi: "#FBBF24",
    listeBg: "rgba(56,189,248,0.2)",
    listeYazi: "#7DD3FC",
  },
  aydinlik: {
    id: "aydinlik",
    ad: "Aydınlık",
    nokta: "#1D4ED8",
    arkaplan: "#F1F5F9",
    kart: "#FFFFFF",
    giris: "#F8FAFC",
    sinir: "#CBD5E1",
    yazi: "#0F172A",
    ikincilYazi: "#475569",
    ucunculYazi: "#334155",
    vurgu: "#1D4ED8",
    vurguYazi: "#FFFFFF",
    ikincilButon: "#E2E8F0",
    basariBg: "#DCFCE7",
    basariYazi: "#166534",
    devamBg: "#FEF3C7",
    devamYazi: "#92400E",
    listeBg: "#DBEAFE",
    listeYazi: "#1E40AF",
  },
};

export function RafProvider({ children }) {
  const [eserler, setEserler] = useState(ESERLER);
  const [temaId, setTemaId] = useState("gece");
  const [yuklendi, setYuklendi] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const kayitli = window.localStorage.getItem(ANAHTAR);
        if (kayitli) {
          const cozulmus = JSON.parse(kayitli);
          if (Array.isArray(cozulmus)) setEserler(cozulmus);
        }
        const kayitliTema = window.localStorage.getItem(TEMA_ANAHTAR);
        if (kayitliTema && TEMALAR[kayitliTema]) setTemaId(kayitliTema);
      }
    } catch (_e) {} finally {
      setYuklendi(true);
    }
  }, []);

  useEffect(() => {
    if (!yuklendi) return;
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(ANAHTAR, JSON.stringify(eserler));
      }
    } catch (_e) {}
  }, [eserler, yuklendi]);

  useEffect(() => {
    if (!yuklendi) return;
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(TEMA_ANAHTAR, temaId);
      }
    } catch (_e) {}
  }, [temaId, yuklendi]);

  function eserEkle(yeniEser) {
    const id = String(Date.now());
    setEserler((onceki) => [{ ...yeniEser, id }, ...onceki]);
    return id;
  }

  function eserGuncelle(id, degisiklik) {
    setEserler((onceki) =>
      onceki.map((e) => (e.id === String(id) ? { ...e, ...degisiklik } : e))
    );
  }

  function eserSil(id) {
    setEserler((onceki) => onceki.filter((e) => e.id !== String(id)));
  }

  return (
    <RafContext.Provider
      value={{
        eserler,
        eserEkle,
        eserGuncelle,
        eserSil,
        tema: TEMALAR[temaId],
        temaId,
        temaDegistir: setTemaId,
      }}
    >
      {children}
    </RafContext.Provider>
  );
}

export function useRaf() {
  return useContext(RafContext);
}