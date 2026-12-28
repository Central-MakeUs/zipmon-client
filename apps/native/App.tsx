import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import { ActivityIndicator, BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

const webUrl = process.env.EXPO_PUBLIC_WEB_URL;
if (!webUrl)
  throw new Error('EXPO_PUBLIC_WEB_URL이 없습니다. .env.example을 .env.local로 복사하세요.');
const source = { uri: webUrl };

export default function App() {
  const webView = useRef<WebView<object>>(null);
  const canGoBack = useRef(false);

  useEffect(() => {
    // 안드로이드 뒤로 가기는 앱을 끄기 전에 웹의 이전 화면으로 먼저 간다.
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!canGoBack.current) return false;
      webView.current?.goBack();
      return true;
    });
    return () => subscription.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.fill} edges={['top']}>
        <WebView
          ref={webView}
          source={source}
          allowsBackForwardNavigationGestures
          onNavigationStateChange={(state) => {
            canGoBack.current = state.canGoBack;
          }}
          startInLoadingState
          renderLoading={() => (
            <View style={styles.cover}>
              <ActivityIndicator accessibilityLabel="불러오는 중" />
            </View>
          )}
          renderError={() => (
            <View style={styles.cover}>
              <Text>화면을 불러오지 못했어요</Text>
              <Pressable
                accessibilityRole="button"
                style={styles.retry}
                onPress={() => webView.current?.reload()}
              >
                <Text>다시 시도</Text>
              </Pressable>
            </View>
          )}
        />
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  // 상태 표시줄 뒤가 web 배경의 맨 위 색과 이어지게 한다.
  fill: { flex: 1, backgroundColor: '#ccecff' },
  cover: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  retry: { padding: 16 },
});
