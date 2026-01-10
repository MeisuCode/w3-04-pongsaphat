import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

 export default function p3(){
    // พื้นที่สี่เหลี่ยม = กว้าง * ยาว
    const [num,setnum] = useState(0)
    const [area, setArea] = useState(0)
    const router = useRouter()

    function calSquare(){
        let result = num / 1000
        setArea(result)
    }
    return(
        <View style={styles.rikka}>
            <Text style={styles.mainTitle}>ลิตรเป็นลูกบาศก์เมตร</Text>

            <Text> {num} ลิตร  {area} ลูกบาศก์เมตร</Text>


            <TextInput 
            style={styles.textInput} 
            placeholder="กว้าง" 
            value={num.toString()}
            onChangeText={(n) => setnum(Number(n))}/>

           
            <Button title="คํานวณ" onPress={() => calSquare()} />

                <Button title="กลับหน้า 2" onPress={() => router.navigate('/square')}/>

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