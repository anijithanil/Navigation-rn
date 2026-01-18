import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const TomatoScreen = () => {
  const navigation = useNavigation()
  return (
    <View style={styles.container}>
      <Text>TomatoScreen</Text>
      <Button title='Go to gold' onPress={()=>navigation.navigate("GoldScreen")}/>
        <Text onPress={()=>navigation.navigate("GoldScreen",{name:"Anu"})}>Anu</Text>
    
        <Text onPress={()=>navigation.navigate("GoldScreen",{name:"Ani"})}>Ani</Text>
    </View>
  )
}

export default TomatoScreen

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'tomato'
    }
})