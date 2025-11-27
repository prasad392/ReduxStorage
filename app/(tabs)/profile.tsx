import { View, Text, Button, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/redux/store'
import { useDispatch } from 'react-redux'
import { TextInput } from 'react-native-gesture-handler'
import { delUser, saveUsers, addUser, loadUsers } from '@/redux/slices/userSlice'

interface UserItem {
  name: string;
  mail: string;
  age: number;
}
const Profile = () => {
  const users = useSelector((state : RootState)=>state.users.userData)
  const dispatch = useDispatch<AppDispatch>()
  const [input,setInput] = useState<UserItem>({
    name: '',
    age: 0,
    mail: ''
  })
  useEffect(()=>{
    loadUsers()
  },[])
  return (
    <View>
      <Text>Profile</Text>
      <TextInput
      style={{
        borderWidth:2,
        borderColor:"#000",
        width:'90%',
        height:60,
        marginVertical:20,
        marginHorizontal:'auto',
        color:'#000',
        fontSize:22
      }}
      placeholder='Name'
      value={input.name}
      onChangeText={(txt)=>setInput(prev=>({...prev,name:txt}))}
      />

      <TextInput
      style={{
        borderWidth:2,
        borderColor:"#000",
        width:'90%',
        height:60,
        marginVertical:20,
        marginHorizontal:'auto',
        color:'#000',
        fontSize:22
      }}
      placeholder='Age'
      value={input.age === 0 ? '' : String(input.age)}
      onChangeText={(txt)=>setInput(prev=>({...prev,age:Number(txt)}))}
      />
      <TextInput
      style={{
        borderWidth:2,
        borderColor:"#000",
        width:'90%',
        height:60,
        marginVertical:20,
        marginHorizontal:'auto',
        color:'#000',
        fontSize:22
      }}
      placeholder='Email'
      value={input.mail}
      onChangeText={(txt)=>setInput(prev=>({...prev,mail:txt}))}
      />

      <TouchableOpacity
      style={{
        borderWidth:2,
        borderColor:"#000",
        width:'70%',
        height:60,
        marginVertical:20,
        marginHorizontal:'auto',
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:'#ffd60a'
      }}
      onPress={()=>{
        dispatch(addUser(input))
        dispatch(saveUsers())
      }}
      >
        <Text style={{fontSize:22}}> save </Text>
      </TouchableOpacity>

      <FlatList
      data={users}
      keyExtractor={item=>item.name.toString()}
      renderItem={({item})=>(
        <>
          <Text style={{fontSize:22}}> {item.name}-{item.mail} </Text>
          <Text style={{fontSize:22}}
          onPress={()=>{
            dispatch(delUser(item.name))
            dispatch(saveUsers())
          }}
          > Delete </Text>
        </>
        
      )}
      />
    </View>
  )
}

export default Profile