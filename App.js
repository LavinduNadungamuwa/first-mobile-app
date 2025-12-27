import { NewAppScreen } from '@react-native/new-app-screen';
import { StyleSheet, useColorScheme, View, Text} from 'react-native';    //core components
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Home from './src/screens/Home';
import CoreCompo from './src/screens/CoreCompo';
import Login from './src/screens/Login';
import Register from './src/screens/Register';


function App() {

  return (
    <SafeAreaProvider>
      {/* <CoreCompo /> */}
      <Login />
      {/* <Register/> */}
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
