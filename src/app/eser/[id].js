import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useRaf } from "../../../data/RafContext";

const DURUMLAR = ["Listemde", "Devam ediyor", "Tamamlandı"];

export default function EserDetay() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { eserler, eserGuncelle, eserSil, tema } = useRaf();
  const eser = eserler.find((e) => e.id === String(id));

  const [durum, setDurum] = useState(eser ? eser.durum : "Listemde");
  const [puan, setPuan] = useState(eser ? eser.puan : 0);
  const [not, setNot] = useState(eser ? eser.not : "");
  const [kaydedildi, setKaydedildi] = useState(false);

  useEffect(() => {
    if (eser) {
      setDurum(eser.durum);
      setPuan(eser.puan);
      setNot(eser.not);
    }
  }, [eser?.id]);

  if (!eser) {
    return (
      <View style={[styles.hataEkran, { backgroundColor: tema.arkaplan }]}>
        <Text style={[styles.hataYazi, { color: tema.yazi }]}>
          Bu eser bulunamadı.
        </Text>
        <Pressable
          accessibilityRole="button"
          style={[styles.geriButon, { backgroundColor: tema.ikincilButon }]}
          onPress={() => router.replace("/")}
        >
          <Text style={[styles.geriYazi, { color: tema.yazi }]}>← Rafa dön</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: tema.arkaplan }}
      contentContainerStyle={styles.kapsayici}
    >
      <Stack.Screen options={{ title: eser.baslik }} />

      <View style={[styles.banner, { backgroundColor: eser.renk || "#1E3A8A" }]}>
        <Text style={styles.bannerEtiket}>
          {eser.tur.toUpperCase()} · {eser.kategori.toUpperCase()}
        </Text>
        <Text style={styles.bannerBaslik}>{eser.baslik}</Text>
        <Text style={styles.bannerAlt}>
          {eser.yaratici} · {eser.yil} · {eser.uzunluk}
        </Text>
      </View>

      <View style={[styles.kart, { backgroundColor: tema.kart, borderColor: tema.sinir }]}>
        <Text style={[styles.bolumBaslik, { color: tema.vurgu }]}>ÖZET</Text>
        <Text style={[styles.ozet, { color: tema.ucunculYazi }]}>{eser.ozet}</Text>

        <Text style={[styles.bolumBaslik, { color: tema.vurgu }]}>DURUM</Text>
        <View style={styles.durumSatiri}>
          {DURUMLAR.map((secenek) => {
            const aktif = durum === secenek;
            return (
              <Pressable
                key={secenek}
                accessibilityRole="button"
                accessibilityLabel={`Durumu ${secenek} olarak seç`}
                onPress={() => { setDurum(secenek); setKaydedildi(false); }}
                style={[
                  styles.durumButon,
                  {
                    backgroundColor: aktif ? tema.vurgu : tema.giris,
                    borderColor: aktif ? tema.vurgu : tema.sinir,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.durumYazi,
                    { color: aktif ? tema.vurguYazi : tema.ucunculYazi },
                  ]}
                >
                  {secenek}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.bolumBaslik, { color: tema.vurgu }]}>PUANIM</Text>
        <View style={styles.yildizSatiri}>
          {[1, 2, 3, 4, 5].map((sayi) => (
            <Pressable
              key={sayi}
              accessibilityRole="button"
              accessibilityLabel={`${sayi} yıldız ver`}
              onPress={() => { setPuan(sayi); setKaydedildi(false); }}
            >
              <Text style={[styles.yildiz, { color: tema.vurgu }]}>
                {sayi <= puan ? "★" : "☆"}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.bolumBaslik, { color: tema.vurgu }]}>KİŞİSEL NOTUM</Text>
        <TextInput
          style={[
            styles.notKutusu,
            { backgroundColor: tema.giris, borderColor: tema.sinir, color: tema.yazi },
          ]}
          multiline
          numberOfLines={4}
          placeholder="Bu eser hakkında kısa notunu yaz..."
          placeholderTextColor={tema.ikincilYazi}
          value={not}
          onChangeText={(metin) => { setNot(metin); setKaydedildi(false); }}
        />

        <Pressable
          accessibilityRole="button"
          style={styles.kaydetButon}
          onPress={() => {
            eserGuncelle(eser.id, { durum, puan, not });
            setKaydedildi(true);
          }}
        >
          <Text style={styles.kaydetYazi}>
            {kaydedildi ? "Kaydedildi ✓ (Rafa yansıdı)" : "Değişiklikleri Kaydet"}
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          style={styles.silButon}
          onPress={() => {
            eserSil(eser.id);
            router.replace("/");
          }}
        >
          <Text style={styles.silYazi}>Bu Eseri Raftan Sil</Text>
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        style={[styles.geriButon, { backgroundColor: tema.ikincilButon }]}
        onPress={() => router.back()}
      >
        <Text style={[styles.geriYazi, { color: tema.yazi }]}>← Rafa dön</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kapsayici: { padding: 16, paddingBottom: 40, maxWidth: 680, width: "100%", alignSelf: "center" },
  hataEkran: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  hataYazi: { fontSize: 18, marginBottom: 16 },
  banner: { borderRadius: 20, padding: 22, marginBottom: 14 },
  bannerEtiket: { color: "rgba(255,255,255,0.82)", fontSize: 11, fontWeight: "700", letterSpacing: 1.3 },
  bannerBaslik: { color: "#FFFFFF", fontSize: 26, fontWeight: "800", marginTop: 8 },
  bannerAlt: { color: "rgba(255,255,255,0.86)", fontSize: 14, marginTop: 6 },
  kart: { borderRadius: 18, padding: 18, borderWidth: 1 },
  bolumBaslik: { fontSize: 12, fontWeight: "700", letterSpacing: 1.2, marginTop: 16, marginBottom: 8 },
  ozet: { fontSize: 15, lineHeight: 22 },
  durumSatiri: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  durumButon: { paddingHorizontal: 13, paddingVertical: 8, borderRadius: 10, borderWidth: 1 },
  durumYazi: { fontSize: 13, fontWeight: "700" },
  yildizSatiri: { flexDirection: "row", gap: 10 },
  yildiz: { fontSize: 34 },
  notKutusu: { borderWidth: 1, borderRadius: 12, padding: 12, fontSize: 15, minHeight: 90, textAlignVertical: "top" },
  kaydetButon: { marginTop: 18, backgroundColor: "#16A34A", padding: 14, borderRadius: 12, alignItems: "center" },
  kaydetYazi: { color: "#FFFFFF", fontSize: 15, fontWeight: "800" },
  silButon: { marginTop: 10, backgroundColor: "rgba(239,68,68,0.14)", padding: 12, borderRadius: 12, alignItems: "center", borderWidth: 1, borderColor: "rgba(239,68,68,0.4)" },
  silYazi: { color: "#EF4444", fontSize: 14, fontWeight: "700" },
  geriButon: { marginTop: 14, padding: 14, borderRadius: 12, alignItems: "center" },
  geriYazi: { fontSize: 15, fontWeight: "700" },
});