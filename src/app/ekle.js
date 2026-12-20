import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useRaf } from "../../data/RafContext";
import { RENK_SECENEKLERI } from "../../data/eserler";

const TURLER = ["Kitap", "Film", "Dizi"];
const DURUMLAR = ["Listemde", "Devam ediyor", "Tamamlandı"];

export default function EserEkle() {
  const router = useRouter();
  const { eserEkle, tema } = useRaf();

  const [baslik, setBaslik] = useState("");
  const [yaratici, setYaratici] = useState("");
  const [yil, setYil] = useState("2025");
  const [uzunluk, setUzunluk] = useState("");
  const [kategori, setKategori] = useState("");
  const [ozet, setOzet] = useState("");
  const [tur, setTur] = useState("Film");
  const [durum, setDurum] = useState("Listemde");
  const [seciliRenk, setSeciliRenk] = useState(RENK_SECENEKLERI[0]);
  const [hata, setHata] = useState("");

  function kaydet() {
    if (!baslik.trim() || !yaratici.trim()) {
      setHata("Lütfen en az eser adı ve yazar/yönetmen bilgisini gir.");
      return;
    }
    const yeniId = eserEkle({
      baslik: baslik.trim(),
      tur,
      yaratici: yaratici.trim(),
      yil: yil.trim() || "—",
      kategori: kategori.trim() || "Genel",
      uzunluk: uzunluk.trim() || "—",
      durum,
      puan: 0,
      renk: seciliRenk.ana,
      koyuRenk: seciliRenk.koyu,
      ozet: ozet.trim() || "Henüz özet eklenmedi.",
      not: "",
    });
    router.replace(`/eser/${yeniId}`);
  }

  return (
    <ScrollView
      style={{ backgroundColor: tema.arkaplan }}
      contentContainerStyle={styles.kapsayici}
    >
      <View style={[styles.kart, { backgroundColor: tema.kart, borderColor: tema.sinir }]}>
        <Text style={[styles.etiket, { color: tema.ikincilYazi }]}>TÜR</Text>
        <View style={styles.secenekSatir}>
          {TURLER.map((t) => {
            const aktif = tur === t;
            return (
              <Pressable
                key={t}
                accessibilityRole="button"
                style={[
                  styles.secenekButon,
                  {
                    backgroundColor: aktif ? tema.vurgu : tema.giris,
                    borderColor: aktif ? tema.vurgu : tema.sinir,
                  },
                ]}
                onPress={() => setTur(t)}
              >
                <Text
                  style={[
                    styles.secenekYazi,
                    { color: aktif ? tema.vurguYazi : tema.ucunculYazi },
                  ]}
                >
                  {t}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.etiket, { color: tema.ikincilYazi }]}>ESER ADI *</Text>
        <TextInput
          style={[styles.input, { backgroundColor: tema.giris, borderColor: tema.sinir, color: tema.yazi }]}
          placeholder="Örn: Dune"
          placeholderTextColor={tema.ikincilYazi}
          value={baslik}
          onChangeText={(v) => { setBaslik(v); setHata(""); }}
        />

        <Text style={[styles.etiket, { color: tema.ikincilYazi }]}>YAZAR / YÖNETMEN *</Text>
        <TextInput
          style={[styles.input, { backgroundColor: tema.giris, borderColor: tema.sinir, color: tema.yazi }]}
          placeholder="Örn: Frank Herbert"
          placeholderTextColor={tema.ikincilYazi}
          value={yaratici}
          onChangeText={(v) => { setYaratici(v); setHata(""); }}
        />

        <View style={styles.ciftSatir}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.etiket, { color: tema.ikincilYazi }]}>YIL</Text>
            <TextInput
              style={[styles.input, { backgroundColor: tema.giris, borderColor: tema.sinir, color: tema.yazi }]}
              placeholder="2024"
              placeholderTextColor={tema.ikincilYazi}
              value={yil}
              onChangeText={setYil}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.etiket, { color: tema.ikincilYazi }]}>UZUNLUK</Text>
            <TextInput
              style={[styles.input, { backgroundColor: tema.giris, borderColor: tema.sinir, color: tema.yazi }]}
              placeholder="2s 15dk / 320 sayfa"
              placeholderTextColor={tema.ikincilYazi}
              value={uzunluk}
              onChangeText={setUzunluk}
            />
          </View>
        </View>

        <Text style={[styles.etiket, { color: tema.ikincilYazi }]}>KATEGORİ</Text>
        <TextInput
          style={[styles.input, { backgroundColor: tema.giris, borderColor: tema.sinir, color: tema.yazi }]}
          placeholder="Örn: Bilim Kurgu, Dram, Roman"
          placeholderTextColor={tema.ikincilYazi}
          value={kategori}
          onChangeText={setKategori}
        />

        <Text style={[styles.etiket, { color: tema.ikincilYazi }]}>DURUM</Text>
        <View style={styles.secenekSatir}>
          {DURUMLAR.map((d) => {
            const aktif = durum === d;
            return (
              <Pressable
                key={d}
                accessibilityRole="button"
                style={[
                  styles.secenekButon,
                  {
                    backgroundColor: aktif ? tema.vurgu : tema.giris,
                    borderColor: aktif ? tema.vurgu : tema.sinir,
                  },
                ]}
                onPress={() => setDurum(d)}
              >
                <Text
                  style={[
                    styles.secenekYazi,
                    { color: aktif ? tema.vurguYazi : tema.ucunculYazi },
                  ]}
                >
                  {d}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.etiket, { color: tema.ikincilYazi }]}>POSTER RENGİ</Text>
        <View style={styles.renkSatir}>
          {RENK_SECENEKLERI.map((r) => {
            const aktif = seciliRenk.ana === r.ana;
            return (
              <Pressable
                key={r.ana}
                accessibilityRole="button"
                accessibilityLabel={`${r.ad} rengini seç`}
                onPress={() => setSeciliRenk(r)}
                style={[
                  styles.renkKutu,
                  { backgroundColor: r.ana },
                  aktif && { borderColor: tema.yazi },
                ]}
              />
            );
          })}
        </View>

        <Text style={[styles.etiket, { color: tema.ikincilYazi }]}>KISA ÖZET</Text>
        <TextInput
          style={[
            styles.input,
            { backgroundColor: tema.giris, borderColor: tema.sinir, color: tema.yazi, minHeight: 80, textAlignVertical: "top" },
          ]}
          multiline
          placeholder="İstersen kısa bir özet yaz..."
          placeholderTextColor={tema.ikincilYazi}
          value={ozet}
          onChangeText={setOzet}
        />

        {hata ? <Text style={styles.hataYazi}>{hata}</Text> : null}

        <Pressable
          accessibilityRole="button"
          style={[styles.kaydetButon, { backgroundColor: tema.vurgu }]}
          onPress={kaydet}
        >
          <Text style={[styles.kaydetYazi, { color: tema.vurguYazi }]}>Rafa Ekle</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kapsayici: { padding: 16, paddingBottom: 40, maxWidth: 680, width: "100%", alignSelf: "center" },
  kart: { borderRadius: 18, padding: 18, borderWidth: 1 },
  etiket: { fontSize: 11, fontWeight: "700", letterSpacing: 1.2, marginTop: 14, marginBottom: 6 },
  input: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
  ciftSatir: { flexDirection: "row", gap: 10 },
  secenekSatir: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  secenekButon: { paddingHorizontal: 13, paddingVertical: 8, borderRadius: 10, borderWidth: 1 },
  secenekYazi: { fontWeight: "700", fontSize: 13 },
  renkSatir: { flexDirection: "row", gap: 10, flexWrap: "wrap" },
  renkKutu: { width: 36, height: 36, borderRadius: 18, borderWidth: 3, borderColor: "transparent" },
  hataYazi: { color: "#EF4444", marginTop: 12, fontSize: 13, fontWeight: "600" },
  kaydetButon: { marginTop: 20, paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  kaydetYazi: { fontSize: 16, fontWeight: "800" },
});