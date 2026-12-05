import React, { useState } from "react";
import {
  SafeAreaView, ScrollView, View, Text, StyleSheet,
  TouchableOpacity, StatusBar
} from "react-native";

const GOLD = "#E7B83F";
const MUTED = "#A9A9A9";
type Tab = "Home" | "Movies" | "Live Football" | "Watchlist" | "Profile";

const documentaries = [
  { title: "Legends of the Game", subtitle: "Football's greatest stories", mark: "🏆" },
  { title: "The Beautiful Game", subtitle: "The passion behind the pitch", mark: "⚽" },
  { title: "Masters of the Game", subtitle: "The managers who changed football", mark: "🎬" }
];
const movies = [
  { title: "The Final Whistle", subtitle: "Drama • Sport", mark: "🎞️" },
  { title: "Dream Team", subtitle: "Teamwork • Inspiration", mark: "⭐" },
  { title: "Beyond the Stadium", subtitle: "Stories that unite us", mark: "🏟️" }
];

export default function App() {
  const [tab, setTab] = useState<Tab>("Home");
  const tabs: { label: Tab; icon: string }[] = [
    { label: "Home", icon: "⌂" },
    { label: "Movies", icon: "▣" },
    { label: "Live Football", icon: "⚽" },
    { label: "Watchlist", icon: "♡" },
    { label: "Profile", icon: "●" }
  ];

  const section = (heading: string, items: typeof movies) => (
    <View style={styles.section}>
      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>{heading}</Text>
        <Text style={styles.seeAll}>SEE ALL  ›</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {items.map((item) => (
          <View key={item.title} style={styles.poster}>
            <Text style={styles.posterMark}>{item.mark}</Text>
            <Text style={styles.posterTitle}>{item.title}</Text>
            <Text style={styles.posterSubtitle}>{item.subtitle}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#080808" />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>BM ON</Text>
          <Text style={styles.tagline}>BEST MOVIES</Text>
        </View>
        <Text style={styles.headerAction}>⌕   ◉</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {tab === "Home" ? (
          <>
            <View style={styles.hero}>
              <Text style={styles.eyebrow}>ONE APP. ENDLESS ENTERTAINMENT.</Text>
              <Text style={styles.heroTitle}>MOVIES <Text style={styles.gold}>× FOOTBALL</Text></Text>
              <Text style={styles.heroCopy}>Epic movies. Legendary teams. Unmissable moments.</Text>
              <TouchableOpacity style={styles.primaryButton} onPress={() => setTab("Movies")}>
                <Text style={styles.primaryButtonText}>EXPLORE BM ON  ›</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.matchCard}>
              <Text style={styles.matchLabel}>⚽ MATCH-DAY CENTRE</Text>
              <Text style={styles.matchTitle}>The next big story starts here.</Text>
              <Text style={styles.muted}>Discover fixtures, team stories and authorised viewing information.</Text>
              <TouchableOpacity onPress={() => setTab("Live Football")}>
                <Text style={styles.textLink}>VIEW FOOTBALL SCHEDULE  ›</Text>
              </TouchableOpacity>
            </View>
            {section("FOOTBALL DOCUMENTARIES", documentaries)}
            {section("MATCH-DAY MOVIE PICKS", movies)}
            <Text style={styles.note}>Preview content only. Live fixtures and viewing links require a licensed data provider.</Text>
          </>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.heroTitle}>{tab.toUpperCase()}</Text>
            <Text style={styles.muted}>
              {tab === "Live Football"
                ? "Football fixtures and authorised viewing information will appear here after a data provider is connected."
                : "This BM ON section is ready for its next development stage."}
            </Text>
            <TouchableOpacity style={styles.primaryButton} onPress={() => setTab("Home")}>
              <Text style={styles.primaryButtonText}>BACK TO HOME</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
      <View style={styles.nav}>
        {tabs.map((item) => (
          <TouchableOpacity key={item.label} style={styles.navItem} onPress={() => setTab(item.label)}>
            <Text style={[styles.navIcon, tab === item.label && styles.active]}>{item.icon}</Text>
            <Text style={[styles.navText, tab === item.label && styles.active]}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#080808" },
  header: { paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#5C471B", flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  brand: { color: GOLD, fontSize: 30, fontWeight: "900", letterSpacing: 3 },
  tagline: { color: "#F4D98A", fontSize: 10, letterSpacing: 3, fontWeight: "700" },
  headerAction: { color: GOLD, fontSize: 27 },
  content: { paddingBottom: 18 },
  hero: { margin: 16, padding: 22, minHeight: 230, justifyContent: "center", borderRadius: 18, borderWidth: 1, borderColor: GOLD, backgroundColor: "#17130A" },
  eyebrow: { color: GOLD, fontSize: 10, letterSpacing: 1.5, fontWeight: "800", marginBottom: 14 },
  heroTitle: { color: "#FFFFFF", fontSize: 29, fontWeight: "900" },
  gold: { color: GOLD },
  heroCopy: { color: "#E5E0D5", fontSize: 15, lineHeight: 22, marginTop: 10, maxWidth: 270 },
  primaryButton: { alignSelf: "flex-start", backgroundColor: GOLD, paddingHorizontal: 18, paddingVertical: 11, borderRadius: 24, marginTop: 20 },
  primaryButtonText: { color: "#090909", fontWeight: "900" },
  matchCard: { marginHorizontal: 16, marginBottom: 22, padding: 17, borderRadius: 15, backgroundColor: "#15120B", borderWidth: 1, borderColor: "#72591F" },
  matchLabel: { color: GOLD, fontWeight: "900", fontSize: 12, letterSpacing: 1 },
  matchTitle: { color: "#FFFFFF", fontSize: 19, fontWeight: "800", marginTop: 9, marginBottom: 6 },
  muted: { color: MUTED, lineHeight: 21, marginTop: 8 },
  textLink: { color: GOLD, fontWeight: "800", marginTop: 15 },
  section: { marginBottom: 23, paddingLeft: 16 },
  sectionHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingRight: 16, marginBottom: 12 },
  sectionTitle: { color: "#F7F4EC", fontSize: 16, fontWeight: "900" },
  seeAll: { color: GOLD, fontSize: 11, fontWeight: "800" },
  poster: { width: 142, height: 190, marginRight: 11, borderRadius: 12, borderWidth: 1, borderColor: "#72591F", backgroundColor: "#19160F", padding: 12, justifyContent: "flex-end" },
  posterMark: { color: GOLD, fontSize: 38, position: "absolute", top: 18, alignSelf: "center" },
  posterTitle: { color: "#FFFFFF", fontSize: 15, fontWeight: "900", marginBottom: 5 },
  posterSubtitle: { color: "#C9B77E", fontSize: 10, lineHeight: 14 },
  note: { color: "#77736A", fontSize: 10, lineHeight: 15, marginHorizontal: 18, marginBottom: 12 },
  placeholder: { padding: 25, minHeight: 350, justifyContent: "center" },
  nav: { flexDirection: "row", justifyContent: "space-around", borderTopWidth: 1, borderTopColor: "#6A5019", paddingTop: 9, paddingBottom: 8, backgroundColor: "#050505" },
  navItem: { alignItems: "center", flex: 1 },
  navIcon: { color: MUTED, fontSize: 22, marginBottom: 3 },
  navText: { color: MUTED, fontSize: 9, fontWeight: "700" },
  active: { color: GOLD }
});
