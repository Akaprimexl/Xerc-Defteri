import React, { useMemo, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Category = "Ərzaq" | "Nəqliyyat" | "Əyləncə";
type Expense = { id: string; ad: string; mebleg: number; kateqoriya: Category };
const CATEGORIES: Category[] = ["Ərzaq", "Nəqliyyat", "Əyləncə"];
const CATEGORY_META: Record<Category, { icon: string; color: string }> = {
  "Ərzaq": { icon: "🛒", color: "#18A878" },
  "Nəqliyyat": { icon: "🚌", color: "#4B7BEC" },
  "Əyləncə": { icon: "🎬", color: "#F07855" },
};

const money = (value: number) => `${value.toFixed(2)} ₼`;

export default function App() {
  const [ad, setAd] = useState("");
  const [mebleg, setMebleg] = useState("");
  const [kateqoriya, setKateqoriya] = useState<Category | null>(null);
  const [filter, setFilter] = useState<Category | "Hamısı">("Hamısı");
  const [xerc, setXerc] = useState<Expense[]>([
    { id: "demo-1", ad: "Kitab", mebleg: 100, kateqoriya: "Əyləncə" },
  ]);
  const [errors, setErrors] = useState<{ ad?: string; mebleg?: string; kateqoriya?: string }>({});

  const total = useMemo(() => xerc.reduce((sum, item) => sum + item.mebleg, 0), [xerc]);
  const categoryTotals = useMemo(
    () => Object.fromEntries(CATEGORIES.map((item) => [
      item,
      xerc.filter((expense) => expense.kateqoriya === item).reduce((sum, expense) => sum + expense.mebleg, 0),
    ])) as Record<Category, number>,
    [xerc],
  );
  const largestCategory = CATEGORIES.reduce(
    (largest, item) => categoryTotals[item] > categoryTotals[largest] ? item : largest,
    CATEGORIES[0],
  );
  const visibleExpenses = filter === "Hamısı" ? xerc : xerc.filter((item) => item.kateqoriya === filter);

  function addExpense() {
    const amount = Number(mebleg.trim().replace(",", "."));
    const nextErrors: typeof errors = {};
    if (!ad.trim()) nextErrors.ad = "Xərcin adını yaz";
    if (!mebleg.trim() || !Number.isFinite(amount) || amount <= 0) nextErrors.mebleg = "Məbləğ 0-dan böyük olmalıdır";
    if (!kateqoriya) nextErrors.kateqoriya = "Kateqoriya seç";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setXerc((current) => [{ id: `${Date.now()}`, ad: ad.trim(), mebleg: amount, kateqoriya: kateqoriya! }, ...current]);
    setAd("");
    setMebleg("");
    setKateqoriya(null);
    setErrors({});
    Keyboard.dismiss();
  }

  function deleteExpense(id: string) {
    Alert.alert("Xərci sil?", "Bu xərc siyahıdan silinəcək.", [
      { text: "Ləğv et", style: "cancel" },
      { text: "Sil", style: "destructive", onPress: () => setXerc((current) => current.filter((item) => item.id !== id)) },
    ]);
  }

  return (
    <SafeAreaView style={styles.flex}>
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <View style={styles.topBar}>
          <Text style={styles.navTitle}>index</Text>
          <Pressable onPress={() => Alert.alert("Xərc dəftəri", "Xərclər bu sessiya ərzində saxlanılır.")} style={styles.settings} accessibilityLabel="Məlumat">
            <Text style={styles.settingsText}>⚙</Text>
          </Pressable>
        </View>
        <Text style={styles.title}>💰 Xərc Dəftəri</Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Ümumi xərc</Text>
          <Text style={styles.total}>{money(total)}</Text>
          <View style={styles.categorySummary}>
            {CATEGORIES.map((item) => {
              const value = categoryTotals[item];
              const width = total > 0 ? Math.max(value > 0 ? 6 : 0, (value / total) * 100) : 0;
              const meta = CATEGORY_META[item];
              return (
                <View key={item} style={styles.summaryRow}>
                  <Text style={styles.summaryName}>{meta.icon} {item}</Text>
                  <View style={styles.barTrack}><View style={[styles.bar, { width: `${width}%`, backgroundColor: meta.color }]} /></View>
                  <Text style={styles.summaryAmount}>{value.toFixed(0)} ₼</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Yeni xərc</Text>
          <View style={styles.inputsRow}>
            <TextInput value={ad} onChangeText={setAd} placeholder="Nəyə xərclədin?" placeholderTextColor={colors.hint} style={[styles.input, styles.nameInput, errors.ad && styles.inputError]} returnKeyType="next" />
            <TextInput value={mebleg} onChangeText={setMebleg} placeholder="₼" placeholderTextColor={colors.hint} keyboardType="decimal-pad" style={[styles.input, styles.amountInput, errors.mebleg && styles.inputError]} />
          </View>
          {errors.ad ? <Text style={styles.error}>{errors.ad}</Text> : null}
          {errors.mebleg ? <Text style={styles.error}>{errors.mebleg}</Text> : null}
          <View style={styles.chips}>
            {CATEGORIES.map((item) => {
              const selected = kateqoriya === item;
              const meta = CATEGORY_META[item];
              return <Pressable key={item} onPress={() => { setKateqoriya(item); setErrors((old) => ({ ...old, kateqoriya: undefined })); }} style={[styles.chip, selected && { backgroundColor: meta.color, borderColor: meta.color }]}><Text style={[styles.chipText, selected && styles.chipTextSelected]}>{meta.icon} {item}</Text></Pressable>;
            })}
          </View>
          {errors.kateqoriya ? <Text style={styles.error}>{errors.kateqoriya}</Text> : null}
          <Pressable onPress={addExpense} style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}><Text style={styles.addButtonText}>Əlavə et</Text></Pressable>
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Xərclər ({visibleExpenses.length})</Text>
          <Text style={styles.hint}>Silmək üçün uzun bas</Text>
        </View>
        <View style={styles.filters}>
          {(["Hamısı", ...CATEGORIES] as Array<Category | "Hamısı">).map((item) => {
            const selected = filter === item;
            const tint = item === "Hamısı" ? colors.green : CATEGORY_META[item].color;
            return <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, selected && { backgroundColor: tint }]}><Text style={[styles.filterText, selected && styles.filterTextSelected]}>{item}</Text></Pressable>;
          })}
        </View>
        {visibleExpenses.length === 0 ? (
          <View style={styles.empty}><Text style={styles.emptyIcon}>🧾</Text><Text style={styles.emptyTitle}>Bu kateqoriyada xərc yoxdur</Text><Text style={styles.hint}>Başqa kateqoriya seç və ya yeni xərc əlavə et.</Text></View>
        ) : visibleExpenses.map((item) => {
          const meta = CATEGORY_META[item.kateqoriya];
          return <Pressable key={item.id} onLongPress={() => deleteExpense(item.id)} delayLongPress={450} style={[styles.expenseCard, item.kateqoriya === largestCategory && styles.highlightCard]}><View style={[styles.expenseIcon, { backgroundColor: `${meta.color}20` }]}><Text style={styles.expenseEmoji}>{meta.icon}</Text></View><View style={styles.expenseInfo}><Text style={styles.expenseName}>{item.ad}</Text><Text style={styles.expenseCategory}>{item.kateqoriya}</Text></View><Text style={[styles.expenseAmount, { color: meta.color }]}>−{money(item.mebleg)}</Text></Pressable>;
        })}
        <View style={styles.footer}><Text style={styles.footerText}>Xərclər yaddaşda yalnız tətbiq açıq olduğu müddətdə saxlanılır.</Text></View>
      </ScrollView>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const colors = { bg: "#F1F6F4", green: "#276C50", greenDark: "#214A55", ink: "#21353A", hint: "#8A9898", white: "#FFFFFF", red: "#BE4B49" };
const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg }, page: { padding: 16, paddingTop: 8, paddingBottom: 40, gap: 14 },
  topBar: { height: 52, flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#E6ECEA", marginBottom: 50, paddingHorizontal: 3 }, navTitle: { color: colors.ink, fontSize: 19, fontWeight: "700" }, title: { color: colors.greenDark, fontSize: 27, fontWeight: "800", marginBottom: 2 }, settings: { width: 42, height: 42, borderRadius: 21, backgroundColor: "#EFF2F1", alignItems: "center", justifyContent: "center", elevation: 2 }, settingsText: { color: colors.greenDark, fontSize: 23 },
  summaryCard: { backgroundColor: colors.greenDark, borderRadius: 22, padding: 20, gap: 8 }, summaryLabel: { color: "#C9D9D9", fontSize: 14 }, total: { color: colors.white, fontSize: 34, fontWeight: "800", marginBottom: 8 }, categorySummary: { gap: 12 }, summaryRow: { flexDirection: "row", alignItems: "center", gap: 8 }, summaryName: { color: colors.white, fontSize: 12, width: 124 }, barTrack: { flex: 1, height: 8, borderRadius: 6, backgroundColor: "#FFFFFF28", overflow: "hidden" }, bar: { height: "100%", borderRadius: 6 }, summaryAmount: { color: "#E4EEEE", width: 42, textAlign: "right", fontSize: 12, fontWeight: "700" },
  formCard: { backgroundColor: colors.white, borderRadius: 20, padding: 16, gap: 12, elevation: 1 }, sectionTitle: { color: colors.ink, fontSize: 17, fontWeight: "800" }, inputsRow: { flexDirection: "row", gap: 10 }, input: { height: 52, borderRadius: 13, borderWidth: 1, borderColor: "#E3E9E8", backgroundColor: "#FCFDFD", paddingHorizontal: 14, color: colors.ink, fontSize: 15 }, nameInput: { flex: 1 }, amountInput: { width: 100 }, inputError: { borderColor: colors.red }, error: { color: colors.red, fontSize: 12, marginTop: -8 }, chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 }, chip: { borderWidth: 1, borderColor: "#E4E9E7", backgroundColor: colors.white, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 10 }, chipText: { color: colors.ink, fontSize: 13, fontWeight: "700" }, chipTextSelected: { color: colors.white }, addButton: { height: 52, borderRadius: 13, backgroundColor: colors.greenDark, alignItems: "center", justifyContent: "center", marginTop: 1 }, pressed: { opacity: 0.78 }, addButtonText: { color: colors.white, fontWeight: "800", fontSize: 15 },
  listHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginTop: 3 }, hint: { color: colors.hint, fontSize: 12 }, filters: { flexDirection: "row", flexWrap: "wrap", gap: 7 }, filter: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 18, backgroundColor: colors.white, borderWidth: 1, borderColor: "#E5EBE9" }, filterText: { color: colors.ink, fontWeight: "700", fontSize: 12 }, filterTextSelected: { color: colors.white },
  expenseCard: { minHeight: 76, padding: 12, borderRadius: 17, backgroundColor: colors.white, flexDirection: "row", alignItems: "center", gap: 12, borderWidth: 1, borderColor: "#EDF0EF" }, highlightCard: { borderColor: "#E6C85C", borderWidth: 2 }, expenseIcon: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" }, expenseEmoji: { fontSize: 22 }, expenseInfo: { flex: 1, gap: 3 }, expenseName: { color: colors.ink, fontWeight: "800", fontSize: 15, textTransform: "capitalize" }, expenseCategory: { color: colors.hint, fontSize: 12 }, expenseAmount: { fontWeight: "800", fontSize: 14 }, empty: { alignItems: "center", padding: 25, backgroundColor: colors.white, borderRadius: 18, gap: 7 }, emptyIcon: { fontSize: 30 }, emptyTitle: { color: colors.ink, fontSize: 15, fontWeight: "700" }, footer: { paddingTop: 4, alignItems: "center" }, footerText: { color: colors.hint, fontSize: 11, textAlign: "center" },
});





