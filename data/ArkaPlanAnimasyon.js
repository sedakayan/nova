import { useEffect, useRef } from "react";
import { Platform, StyleSheet, View } from "react-native";

export default function ArkaPlanAnimasyon({ tema }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (Platform.OS !== "web" || typeof window === "undefined") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animasyonId;
    let genislik = (canvas.width = window.innerWidth);
    let yukseklik = (canvas.height = window.innerHeight);

    const aydinlikMi = tema.id === "aydinlik";
    const vurguRgb = hexToRgb(tema.vurgu);
    const beyazRgb = aydinlikMi ? "30, 41, 59" : "248, 250, 252";

    const fare = { x: 0.5, y: 0.5 };
    const kayanlar = [];
    let sonrakiKayan = Date.now() + 2600;

    const adet = Math.min(125, Math.max(75, Math.floor((genislik * yukseklik) / 11500)));
    const yildizlar = Array.from({ length: adet }, () => ({
      x: Math.random() * genislik,
      y: Math.random() * yukseklik,
      r: Math.random() * 1.55 + 0.45,
      vx: (Math.random() - 0.5) * 0.1,
      vy: -Math.random() * 0.09 - 0.02,
      tabanAlfa: Math.random() * 0.28 + 0.24,
      faz: Math.random() * Math.PI * 2,
      hiz: Math.random() * 0.015 + 0.008,
      derinlik: Math.random() * 0.7 + 0.3,
      renkliMi: Math.random() < 0.26,
    }));

    function boyutGuncelle() {
      genislik = canvas.width = window.innerWidth;
      yukseklik = canvas.height = window.innerHeight;
    }

    function fareHareket(e) {
      fare.x = e.clientX / Math.max(1, genislik);
      fare.y = e.clientY / Math.max(1, yukseklik);
    }

    function kayanOlustur() {
      const baslangicX = Math.random() * genislik * 0.65 + genislik * 0.08;
      const baslangicY = Math.random() * yukseklik * 0.32;
      const hiz = 6 + Math.random() * 2.5;

      kayanlar.push({
        x: baslangicX,
        y: baslangicY,
        vx: hiz,
        vy: hiz * (0.36 + Math.random() * 0.14),
        uzunluk: 120 + Math.random() * 65,
        omur: 1,
        renk: Math.random() < 0.35 ? vurguRgb : "255, 255, 255",
      });
    }

    function ciz() {
      ctx.clearRect(0, 0, genislik, yukseklik);

      const kaymaX = (fare.x - 0.5) * 20;
      const kaymaY = (fare.y - 0.5) * 14;

      for (let i = 0; i < yildizlar.length; i++) {
        const s = yildizlar[i];
        s.x += s.vx;
        s.y += s.vy;

        if (s.y < -10) {
          s.y = yukseklik + 10;
          s.x = Math.random() * genislik;
        }
        if (s.x < -10) s.x = genislik + 10;
        if (s.x > genislik + 10) s.x = -10;

        s.faz += s.hiz;
        const titresim = (Math.sin(s.faz) + 1) / 2;
        const alfa = (s.tabanAlfa + titresim * 0.34) * (aydinlikMi ? 0.36 : 0.95);
        const cx = s.x - kaymaX * s.derinlik;
        const cy = s.y - kaymaY * s.derinlik;
        const rgb = s.renkliMi ? vurguRgb : beyazRgb;

        ctx.beginPath();
        ctx.arc(cx, cy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alfa})`;
        ctx.fill();

        if (!aydinlikMi && s.r > 1.35) {
          ctx.beginPath();
          ctx.arc(cx, cy, s.r * 2.9, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alfa * 0.16})`;
          ctx.fill();
        }
      }

      const simdi = Date.now();
      if (!aydinlikMi && simdi > sonrakiKayan) {
        kayanOlustur();
        sonrakiKayan = simdi + 3500 + Math.random() * 2500;
      }

      for (let i = kayanlar.length - 1; i >= 0; i--) {
        const k = kayanlar[i];
        const kuyrukX = k.x - k.vx * (k.uzunluk / 7.5);
        const kuyrukY = k.y - k.vy * (k.uzunluk / 7.5);

        const grad = ctx.createLinearGradient(k.x, k.y, kuyrukX, kuyrukY);
        grad.addColorStop(0, `rgba(${k.renk}, ${k.omur * 0.85})`);
        grad.addColorStop(0.4, `rgba(${k.renk}, ${k.omur * 0.32})`);
        grad.addColorStop(1, `rgba(${k.renk}, 0)`);

        ctx.beginPath();
        ctx.moveTo(k.x, k.y);
        ctx.lineTo(kuyrukX, kuyrukY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(k.x, k.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${k.omur * 0.9})`;
        ctx.fill();

        k.x += k.vx;
        k.y += k.vy;
        k.omur -= 0.014;

        if (k.omur <= 0 || k.x > genislik + 150 || k.y > yukseklik + 150) {
          kayanlar.splice(i, 1);
        }
      }

      animasyonId = window.requestAnimationFrame(ciz);
    }

    window.addEventListener("resize", boyutGuncelle);
    window.addEventListener("mousemove", fareHareket);
    ciz();

    return () => {
      window.cancelAnimationFrame(animasyonId);
      window.removeEventListener("resize", boyutGuncelle);
      window.removeEventListener("mousemove", fareHareket);
    };
  }, [tema.id, tema.vurgu]);

  if (Platform.OS !== "web") {
    return null;
  }

  return (
    <View pointerEvents="none" style={styles.katman}>
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          display: "block",
        }}
      />
    </View>
  );
}

function hexToRgb(hex) {
  const temiz = (hex || "#F59E0B").replace("#", "");
  const r = parseInt(temiz.substring(0, 2), 16) || 245;
  const g = parseInt(temiz.substring(2, 4), 16) || 158;
  const b = parseInt(temiz.substring(4, 6), 16) || 11;
  return `${r}, ${g}, ${b}`;
}

const styles = StyleSheet.create({
  katman: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
    zIndex: 0,
  },
});