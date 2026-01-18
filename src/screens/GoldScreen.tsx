import { Button, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

const GoldScreen = () => {
  const navigation = useNavigation();
  const { name, params } = useRoute();
  console.log(name);
  console.log(params);

  return (
    <View style={styles.container}>
      <Text>GoldScreen</Text>
      <Button
        title="go to purple screen"
        onPress={() => navigation.navigate("PurpleScreen")}
      />
      <Text>Hello, {params?.name}</Text> 
    </View>
  );
};

export default GoldScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "gold",
  },
});
