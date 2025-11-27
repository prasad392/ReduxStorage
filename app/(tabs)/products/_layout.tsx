import { View, Text } from 'react-native'
import React from 'react'
import Drawer from 'expo-router/drawer'

export default function ProductsLayout() {
  return (
    <Drawer>
        <Drawer.Screen name='index' options={{headerShown:false}}/>
        <Drawer.Screen name='[id]' options={{headerShown:false,title:'Product Details'}}/>
    </Drawer>
  )
}