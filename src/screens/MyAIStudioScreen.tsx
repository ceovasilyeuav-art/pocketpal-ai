import React from 'react';
import {StyleSheet, Platform, StatusBar} from 'react-native';
import {WebView} from 'react-native-webview';
import {SafeAreaView} from 'react-native-safe-area-context';

const MyAIStudioScreen = () => {
  const htmlSource =
    Platform.OS === 'ios'
      ? require('../assets/myai-studio.html')
      : {uri: 'file:///android_asset/myai-studio.html'};

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      <WebView
        originWhitelist={['*']}
        source={htmlSource}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowFileAccess={true}
        allowUniversalAccessFromFileURLs={true}
        mixedContentMode="always"
        startInLoadingState={true}
        scalesPageToFit={true}
        setSupportMultipleWindows={false}
        onMessage={event => {
          console.log('Message from WebView:', event.nativeEvent.data);
        }}
      />
    </SafeAreaView>
  );
};

export default MyAIStudioScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  webview: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
});
