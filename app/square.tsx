import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";

 export default function Square(){
    // พื้นที่สี่เหลี่ยม = กว้าง * ยาว
    const [width,setWidth] = useState(0)
    const [lenght, setLenght] = useState(0)
    const [area, setArea] = useState(0)
    return(
        <View style={styles.rikka}>
            <Text style={styles.mainTitle}>คํานวณพื้นที่4เหลี่ยม</Text>

            <Button title="กลับหน้าแรก" />

            <TextInput style={styles.textInput} 
            placeholder="กว้าง" 
            value={width.toString()}
            onChangeText={(w) => setWidth(Number(w))}/>

            <TextInput style={styles.textInput} 
            placeholder="ยาว"
            value={width.toString()}
            onChangeText={(w) => setWidth(Number(w))}/>

            <Button title="คํานวณ"/>
        </View>
    )
 }

 const styles = StyleSheet.create({
    rikka:{
        flex: 1,
        backgroundColor:"lightsalmon",
        justifyContent: "center",
        alignItems: "center",
        gap:20
    },
    mainTitle:{
        fontSize:35,
        fontWeight:"700"
    },
    textInput:{
       borderWidth: 1,
       width:"80%",
       borderColor:"white"
       
        
    }
 })