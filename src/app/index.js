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
import ArkaPlanAnimasyon from "../../data/ArkaPlanAnimasyon";
import { TEMALAR, useRaf } from "../../data/RafContext";

const TURLER = ["Tümü", "Kitap", "Film", "Dizi"];

export default function AnaEkran() {
  const router = useRouter();
  const { eserler, tema, temaId, temaDegistir } = useRaf();
  const [seciliTur, setSeciliTur] = useState("Tümü");
  const [arama, setArama] = useState("");
  const [oneri, setOneri] = useState(null);

  const durumStil = {
    "Tamamlandı": { bg: tema.basariBg, yazi: tema.basariYazi },
    "Devam ediyor": { bg: tema.devamBg, yazi: tema.devamYazi },
    "Listemde": { bg: tema.listeBg, yazi: tema.listeYazi },
  };

  const filtrelenmis = eserler.filter((eser) => {
    const turUygun = seciliTur === "Tümü" || eser.tur === seciliTur;
    const aranan = arama.trim().toLowerCase();
    const aramaUygun =
      !aranan ||
      eser.baslik.toLowerCase().includes(aranan) ||
      eser.yaratici.toLowerCase().includes(aranan);
    return turUygun && aramaUygun;
  });

  const tamamlanan = eserler.filter((e) => e.durum === "Tamamlandı").length;
  const listede = eserler.filter((e) => e.durum === "Listemde");

  function rastgeleOner() {
    const havuz = listede.length > 0 ? listede : eserler;
    if (havuz.length === 0) return;
    setOneri(havuz[Math.floor(Math.random() * havuz.length)]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: tema.arkaplan }}>
      <ArkaPlanAnimasyon tema={tema} />
      <ScrollView
        style={{ flex: 1, backgroundColor: "transparent" }}
        contentContainerStyle={styles.kapsayici}
      >
        <View
          style={[
            styles.heroKart,
            { backgroundColor: tema.kart, borderColor: tema.sinir },
          ]}
        >
          <View style={styles.heroUst}>
            <View>
              <Text style={[styles.heroEtiket, { color: tema.vurgu }]}>
                KİŞİSEL KÜTÜPHANE
              </Text>
              <Text style={[styles.heroBaslik, { color: tema.yazi }]}>
                NOVA — Kitap, Film & Dizi
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Yeni eser ekle"
              style={[styles.ekleButon, { backgroundColor: tema.vurgu }]}
              onPress={() => router.push("/ekle")}
            >
              <Text style={[styles.ekleButonYazi, { color: tema.vurguYazi }]}>
                + Ekle
              </Text>
            </Pressable>
          </View>

          <View style={styles.temaSatir}>
            <Text style={[styles.temaEtiket, { color: tema.ikincilYazi }]}>
              Tema:
            </Text>
            {Object.values(TEMALAR).map((t) => {
              const aktif = temaId === t.id;
              return (
                <Pressable
                  key={t.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${t.ad} temasını seç`}
                  onPress={() => temaDegistir(t.id)}
                  style={[
                    styles.temaButon,
                    {
                      backgroundColor: aktif ? tema.vurgu : tema.giris,
                      borderColor: aktif ? tema.vurgu : tema.sinir,
                    },
                  ]}
                >
                  <View style={[styles.temaNokta, { backgroundColor: t.nokta }]} />
                  <Text
                    style={[
                      styles.temaButonYazi,
                      { color: aktif ? tema.vurguYazi : tema.ucunculYazi },
                    ]}
                  >
                    {t.ad}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={[styles.ozetSatir, { borderTopColor: tema.sinir }]}>
            <View style={styles.ozetKutu}>
              <Text style={[styles.ozetSayi, { color: tema.yazi }]}>
                {eserler.length}
              </Text>
              <Text style={[styles.ozetEtiket, { color: tema.ikincilYazi }]}>
                Toplam
              </Text>
            </View>
            <View style={[styles.ozetAyrac, { backgroundColor: tema.sinir }]} />
            <View style={styles.ozetKutu}>
              <Text style={[styles.ozetSayi, { color: tema.yazi }]}>
                {tamamlanan}
              </Text>
              <Text style={[styles.ozetEtiket, { color: tema.ikincilYazi }]}>
                Tamamlandı
              </Text>
            </View>
            <View style={[styles.ozetAyrac, { backgroundColor: tema.sinir }]} />
            <View style={styles.ozetKutu}>
              <Text style={[styles.ozetSayi, { color: tema.yazi }]}>
                {listede.length}
              </Text>
              <Text style={[styles.ozetEtiket, { color: tema.ikincilYazi }]}>
                Listemde
              </Text>
            </View>
          </View>
        </View>

        <View
          style={[
            styles.oneriKart,
            { backgroundColor: tema.kart, borderColor: tema.sinir },
          ]}
        >
          <View style={styles.oneriUst}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.oneriBaslik, { color: tema.yazi }]}>
                Bugün ne izlesem / okusam?
              </Text>
              <Text style={[styles.oneriAlt, { color: tema.ikincilYazi }]}>
                {listede.length > 0
                  ? `Listendeki ${listede.length} eser arasından rastgele seç.`
                  : "Listendeki eserler arasından rastgele seç."}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Rastgele eser öner"
              style={[
                styles.oneriButon,
                { backgroundColor: tema.ikincilButon, borderColor: tema.sinir },
              ]}
              onPress={rastgeleOner}
            >
              <Text style={[styles.oneriButonYazi, { color: tema.yazi }]}>
                Seç
              </Text>
            </Pressable>
          </View>

          {oneri && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${oneri.baslik} önerisini aç`}
              style={[
                styles.oneriSonuc,
                {
                  backgroundColor: tema.giris,
                  borderLeftColor: oneri.renk || tema.vurgu,
                },
              ]}
              onPress={() => router.push(`/eser/${oneri.id}`)}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.oneriSonucEtiket, { color: tema.vurgu }]}>
                  BUGÜNÜN ÖNERİSİ · {oneri.tur.toUpperCase()}
                </Text>
                <Text style={[styles.oneriSonucBaslik, { color: tema.yazi }]}>
                  {oneri.baslik}
                </Text>
                <Text style={[styles.oneriSonucAlt, { color: tema.ikincilYazi }]}>
                  {oneri.yaratici} · {oneri.uzunluk}
                </Text>
              </View>
              <Text style={[styles.oneriGit, { color: tema.vurgu }]}>Aç →</Text>
            </Pressable>
          )}
        </View>

        <TextInput
          style={[
            styles.aramaKutusu,
            {
              backgroundColor: tema.kart,
              borderColor: tema.sinir,
              color: tema.yazi,
            },
          ]}
          placeholder="Eser, yazar veya yönetmen ara..."
          placeholderTextColor={tema.ikincilYazi}
          value={arama}
          onChangeText={setArama}
          accessibilityLabel="Eser arama kutusu"
        />

        <View style={styles.filtreSatiri}>
          {TURLER.map((tur) => {
            const aktif = seciliTur === tur;
            return (
              <Pressable
                key={tur}
                accessibilityRole="button"
                accessibilityLabel={`${tur} filtresini seç`}
                onPress={() => setSeciliTur(tur)}
                style={[
                  styles.filtreButon,
                  {
                    backgroundColor: aktif ? tema.vurgu : tema.kart,
                    borderColor: aktif ? tema.vurgu : tema.sinir,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filtreYazi,
                    { color: aktif ? tema.vurguYazi : tema.ucunculYazi },
                  ]}
                >
                  {tur}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {filtrelenmis.length === 0 ? (
          <Text style={[styles.bosYazi, { color: tema.ikincilYazi }]}>
            Aramaya uygun eser bulunamadı.
          </Text>
        ) : (
          <View style={styles.kartGrid}>
            {filtrelenmis.map((eser) => {
              const durum = durumStil[eser.durum] || durumStil["Listemde"];
              return (
                <Pressable
                  key={eser.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${eser.baslik} detayını aç`}
                  style={[
                    styles.posterKart,
                    { backgroundColor: tema.kart, borderColor: tema.sinir },
                  ]}
                  onPress={() => router.push(`/eser/${eser.id}`)}
                >
                  <View
                    style={[
                      styles.posterKapak,
                      { backgroundColor: eser.renk || "#1E3A8A" },
                    ]}
                  >
                    <Text style={styles.posterTur}>{eser.tur.toUpperCase()}</Text>
                    <Text style={styles.posterBaslik} numberOfLines={2}>
                      {eser.baslik}
                    </Text>
                    <Text style={styles.posterYil}>{eser.yil}</Text>
                  </View>

                  <View style={styles.posterGovde}>
                    <Text
                      style={[styles.yaratici, { color: tema.ucunculYazi }]}
                      numberOfLines={1}
                    >
                      {eser.yaratici}
                    </Text>
                    <View style={styles.posterAlt}>
                      <View style={[styles.rozet, { backgroundColor: durum.bg }]}>
                        <Text style={[styles.rozetYazi, { color: durum.yazi }]}>
                          {eser.durum}
                        </Text>
                      </View>
                      <Text style={[styles.puan, { color: tema.vurgu }]}>
                        {eser.puan > 0 ? `★ ${eser.puan}/5` : "—"}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { padding: 16, paddingBottom: 40, maxWidth: 820, width: "100%", alignSelf: "center" },
  heroKart: { borderRadius: 20, padding: 18, borderWidth: 1, marginBottom: 14 },
  heroUst: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 },
  heroEtiket: { fontSize: 11, fontWeight: "700", letterSpacing: 1.4 },
  heroBaslik: { fontSize: 22, fontWeight: "800", marginTop: 4 },
  ekleButon: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  ekleButonYazi: { fontWeight: "800", fontSize: 14 },
  temaSatir: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 14 },
  temaEtiket: { fontSize: 12, fontWeight: "700", marginRight: 2 },
  temaButon: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, borderWidth: 1 },
  temaNokta: { width: 10, height: 10, borderRadius: 5, borderWidth: 1, borderColor: "rgba(255,255,255,0.5)" },
  temaButonYazi: { fontSize: 12, fontWeight: "700" },
  ozetSatir: { flexDirection: "row", marginTop: 16, paddingTop: 14, borderTopWidth: 1, alignItems: "center" },
  ozetKutu: { flex: 1, alignItems: "center" },
  ozetAyrac: { width: 1, height: 28 },
  ozetSayi: { fontSize: 22, fontWeight: "800" },
  ozetEtiket: { fontSize: 12, marginTop: 2 },
  oneriKart: { borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 14 },
  oneriUst: { flexDirection: "row", alignItems: "center", gap: 12 },
  oneriBaslik: { fontSize: 15, fontWeight: "700" },
  oneriAlt: { fontSize: 13, marginTop: 2 },
  oneriButon: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 10, borderWidth: 1 },
  oneriButonYazi: { fontWeight: "700", fontSize: 14 },
  oneriSonuc: { marginTop: 12, borderRadius: 12, padding: 12, borderLeftWidth: 4, flexDirection: "row", alignItems: "center", gap: 10 },
  oneriSonucEtiket: { fontSize: 11, fontWeight: "700", letterSpacing: 1 },
  oneriSonucBaslik: { fontSize: 16, fontWeight: "700", marginTop: 2 },
  oneriSonucAlt: { fontSize: 13, marginTop: 2 },
  oneriGit: { fontWeight: "700", fontSize: 14 },
  aramaKutusu: { borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, borderWidth: 1, marginBottom: 12 },
  filtreSatiri: { flexDirection: "row", gap: 8, marginBottom: 16, flexWrap: "wrap" },
  filtreButon: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  filtreYazi: { fontWeight: "700", fontSize: 14 },
  bosYazi: { textAlign: "center", marginTop: 32, fontSize: 15 },
  kartGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  posterKart: { width: "48%", flexGrow: 1, minWidth: 155, borderRadius: 16, overflow: "hidden", borderWidth: 1 },
  posterKapak: { height: 118, padding: 14, justifyContent: "space-between" },
  posterTur: { color: "rgba(255,255,255,0.84)", fontSize: 11, fontWeight: "700", letterSpacing: 1.2 },
  posterBaslik: { color: "#FFFFFF", fontSize: 17, fontWeight: "800", lineHeight: 21 },
  posterYil: { color: "rgba(255,255,255,0.8)", fontSize: 12, fontWeight: "600" },
  posterGovde: { padding: 12 },
  yaratici: { fontSize: 13, fontWeight: "600" },
  posterAlt: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 },
  rozet: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  rozetYazi: { fontSize: 11, fontWeight: "700" },
  puan: { fontSize: 12, fontWeight: "700" },
});