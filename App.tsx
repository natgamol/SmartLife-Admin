import {useState} from 'react';
import {ActivityIndicator, Alert, StyleSheet, View} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {
  Prompt_400Regular,
  Prompt_500Medium,
  Prompt_600SemiBold,
  Prompt_700Bold,
  Prompt_800ExtraBold,
  useFonts as usePromptFonts,
} from '@expo-google-fonts/prompt';
import {
  MaterialSymbols_400Regular,
  useFonts as useSymbolFonts,
} from '@expo-google-fonts/material-symbols';

import AdminPortal from '@/screens/admin/admin-portal';

export default function App() {
  const [page, setPage] = useState('admin_dashboard');
  const [promptLoaded] = usePromptFonts({
    Prompt_400Regular,
    Prompt_500Medium,
    Prompt_600SemiBold,
    Prompt_700Bold,
    Prompt_800ExtraBold,
  });
  const [symbolsLoaded] = useSymbolFonts({MaterialSymbols_400Regular});

  if (!promptLoaded || !symbolsLoaded) {
    return <View style={styles.loading}><ActivityIndicator color="#6f966f" size="large" /></View>;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AdminPortal
        onLogout={async () => Alert.alert('UI Preview', 'โปรเจกต์นี้ไม่มีระบบ Login หรือ Firebase')}
        onNavigate={setPage}
        page={page}
      />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {alignItems: 'center', backgroundColor: '#f1f4ed', flex: 1, justifyContent: 'center'},
});
