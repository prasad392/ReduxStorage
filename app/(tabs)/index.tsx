import { Button, Platform, StatusBar, StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {RootState} from '@/redux/store'
import { increment } from "@/redux/slices/counterSlice";

export default function Index() {
  const count = useSelector((state: RootState)=>state.counter.value)
  const dispatch = useDispatch()
  // const user = useSelector((state: RootState)=>state.user.name)
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'}/>
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Text> count: {count} </Text>
      <Button title="inc" onPress={()=>dispatch(increment())}/>
        <Text style={{fontSize:22}}>  </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{
    flex:1,
  }
})