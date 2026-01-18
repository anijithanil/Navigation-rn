import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import PurpleScreen from './src/screens/PurpleScreen';
import { NavigationContainer } from '@react-navigation/native';
import MainStackNavigator from './src/navigation/MainStackNavigator';
import MyTabs from './src/navigation/MyTabs';

export default function App() {
  return (
     <NavigationContainer>
      {/* <MainStackNavigator/> */}
      <MyTabs/>
     </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
