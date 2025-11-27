import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AppDispatch, RootState } from "../store";
import AsyncStorage from '@react-native-async-storage/async-storage';

interface userItem {
    name: string;
    age: number;
    mail: string;
}

interface userState {
    userData: userItem[];
}
const initialState : userState= { userData: []}
const userSlice = createSlice({
    name:'userData',
    initialState,
    reducers:{
        setUser:(state,action : PayloadAction<userItem[]>)=>
            {state.userData =action.payload},
        addUser:(state,action : PayloadAction<userItem>)=>{
            {state.userData.push(action.payload)}
        },
        delUser: (state, action : PayloadAction<string>)=>{
            state.userData = state.userData.filter(n=>n.name !== action.payload)
        }
    }
})


export const {setUser,delUser,addUser} = userSlice.actions;
export default userSlice.reducer;

export const saveUsers =()=> async(dispatch: AppDispatch, getState:()=>RootState)=>{
    try{
        const {users} = getState();
        await AsyncStorage.setItem('userData',JSON.stringify(users.userData))
    }
    catch(err){
        console.log(err)
    }
}

export const loadUsers = ()=> async(dispatch: AppDispatch)=>{
    try{
        const saved = await AsyncStorage.getItem('userData');
        if(saved){
            dispatch(setUser(JSON.parse(saved)));
        }
    }
    catch(err){
        console.log(err)
    }
}