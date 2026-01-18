import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import PurpleScreen from "../screens/PurpleScreen";
import GoldScreen from "../screens/GoldScreen";
import TomatoScreen from "../screens/TomatoScreen";
import AntDesign from '@expo/vector-icons/AntDesign';

const Tab = createBottomTabNavigator();

export default function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "red",
        tabBarInactiveTintColor: "blue",
        tabBarStyle:{
            backgroundColor:'green'
        },
        tabBarLabelStyle:{
            fontSize:11
        }
      }}
      
    >
      <Tab.Screen
        options={{ title: "Purple",tabBarIcon:({size,color,focused})=><AntDesign name="home" size={24} color={color} /> }}
        name="PurpleScreen"
        component={PurpleScreen}
      />
      <Tab.Screen
        options={{ title: "Gold" }}
        name="GoldScreen"
        component={GoldScreen}
      />
      <Tab.Screen
        options={{ title: "Tomato" }}
        name="TomatoScreen"
        component={TomatoScreen}
      />
    </Tab.Navigator>
  );
}
