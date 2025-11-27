import { View, Text, Button } from 'react-native'
import React from 'react'
import { router } from 'expo-router'

const Products = () => {
  return (
    <View>
      <Text>Products</Text>
      <Button title='newPro'
      onPress={()=>{
        router.push('/(tabs)/products/[id]')
      }}
      />
    </View>
  )
}

export default Products