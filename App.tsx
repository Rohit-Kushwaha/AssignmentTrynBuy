import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { MainNavigation } from './src/Route/navigation';
import RNBootSplash from 'react-native-bootsplash';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';

function App() {
  return (
    <Provider store={store}>
      <NavigationContainer onReady={() => RNBootSplash.hide({ fade: true })}>
        <SafeAreaProvider>
          <MainNavigation />
        </SafeAreaProvider>
      </NavigationContainer>
    </Provider>
  );
}

export default App;
