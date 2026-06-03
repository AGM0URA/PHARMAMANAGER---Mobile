import { useCallback } from 'react';
import { LogBox, Text, TextInput } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import Routes from './routes/app.routes';
import { ErrorBoundary } from './components/ErrorBoundary';

// Mantém a splash visível até termos checado autenticação
SplashScreen.preventAutoHideAsync().catch(() => {});

// Erros globais não tratados (compatível com versões do RN que expõem ErrorUtils)
try {
  const { ErrorUtils } = require('react-native');
  const prev = ErrorUtils?.getGlobalHandler?.();
  ErrorUtils?.setGlobalHandler?.((error, isFatal) => {
    console.error('Erro global:', error, isFatal);
    prev?.(error, isFatal);
  });
} catch {
  /* noop */
}

LogBox.ignoreLogs(['Support for defaultProps']);

if (Text.defaultProps == null) Text.defaultProps = {};
Text.defaultProps.allowFontScaling = true;
if (TextInput.defaultProps == null) TextInput.defaultProps = {};
TextInput.defaultProps.allowFontScaling = true;

export default function App() {
  const onGlobalError = useCallback((err) => {
    console.error('ErrorBoundary capturou:', err);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ErrorBoundary onError={onGlobalError}>
          <Routes />
        </ErrorBoundary>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
