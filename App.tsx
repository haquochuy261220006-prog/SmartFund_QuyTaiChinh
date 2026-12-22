import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { SmartFundProvider, useSmartFund } from './src/context/SmartFundContext';
import { OverviewScreen } from './src/screens/OverviewScreen';
import { FundsScreen } from './src/screens/FundsScreen';
import { HistoryScreen } from './src/screens/HistoryScreen';
import { SpendingMapScreen } from './src/screens/SpendingMapScreen';
import { ChatbotScreen } from './src/screens/ChatbotScreen';
import { ManualTxModal, SettingsModal, SimulatorModal } from './src/components/AppModals';
import { Colors } from './src/theme/colors';

type TabKey = 'overview' | 'funds' | 'history' | 'map' | 'chat';

const TABS: { key: TabKey; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'overview', label: 'Tổng quan', icon: 'home' },
  { key: 'funds', label: 'Các quỹ', icon: 'wallet' },
  { key: 'history', label: 'Lịch sử', icon: 'time' },
  { key: 'map', label: 'Bản đồ', icon: 'map' },
  { key: 'chat', label: 'Trợ lý AI', icon: 'sparkles' },
];

const TITLES: Record<TabKey, string> = {
  overview: 'SmartFund',
  funds: 'Quỹ chi tiêu',
  history: 'Lịch sử giao dịch',
  map: 'Bản đồ chi tiêu',
  chat: 'Trợ lý SmartFund',
};

const RootShell: React.FC = () => {
  const { loaded, banner, clearBanner } = useSmartFund();
  const [tab, setTab] = useState<TabKey>('overview');
  const [showSim, setShowSim] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (!banner) return;
    const t = setTimeout(() => clearBanner(), 4000);
    return () => clearTimeout(t);
  }, [banner, clearBanner]);

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="light" backgroundColor={Colors.primary} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{TITLES[tab]}</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => setShowSim(true)}>
            <Ionicons name="flash" size={22} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => setShowSettings(true)}>
            <Ionicons name="settings-outline" size={22} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Banner thông báo tức thì */}
      {!!banner && (
        <TouchableOpacity style={styles.banner} onPress={clearBanner}>
          <Text style={styles.bannerText}>{banner}</Text>
        </TouchableOpacity>
      )}

      {/* Nội dung từng màn hình */}
      <View style={styles.body}>
        {tab === 'overview' && (
          <OverviewScreen
            onOpenSimulator={() => setShowSim(true)}
            onOpenManual={() => setShowManual(true)}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {tab === 'funds' && <FundsScreen />}
        {tab === 'history' && <HistoryScreen />}
        {tab === 'map' && <SpendingMapScreen />}
        {tab === 'chat' && <ChatbotScreen />}
      </View>

      {/* Thanh điều hướng dưới cùng */}
      <View style={styles.tabBar}>
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <TouchableOpacity key={t.key} style={styles.tabItem} onPress={() => setTab(t.key)}>
              <View style={[styles.tabIconPill, active && styles.tabIconPillActive]}>
                <Ionicons
                  name={t.icon}
                  size={20}
                  color={active ? Colors.primary : Colors.slateMuted}
                />
              </View>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]} numberOfLines={1}>
                {t.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <SimulatorModal visible={showSim} onClose={() => setShowSim(false)} />
      <ManualTxModal visible={showManual} onClose={() => setShowManual(false)} />
      <SettingsModal visible={showSettings} onClose={() => setShowSettings(false)} />
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <SmartFundProvider>
        <RootShell />
      </SmartFundProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.primary },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.mintBg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: { color: Colors.white, fontSize: 20, fontWeight: '800' },
  headerActions: { flexDirection: 'row', gap: 6 },
  iconBtn: { padding: 6 },
  banner: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  bannerText: { color: Colors.white, fontSize: 12, fontWeight: '600' },
  body: { flex: 1, backgroundColor: Colors.mintBg },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 6,
    paddingBottom: 6,
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabIconPill: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 99,
  },
  tabIconPillActive: { backgroundColor: Colors.mintSoft },
  tabLabel: { fontSize: 11, color: Colors.slateMuted, marginTop: 2, fontWeight: '600' },
  tabLabelActive: { color: Colors.primary, fontWeight: '700' },
});
