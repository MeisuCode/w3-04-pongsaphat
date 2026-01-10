import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

 export default function Square(){
    // พื้นที่สี่เหลี่ยม = กว้าง * ยาว
    const [width,setWidth] = useState(0)
    const [lenght, setLenght] = useState(0)
    const [area, setArea] = useState(0)
    const router = useRouter()

    function calSquare(){
        let result = width * lenght
        setArea(result)
    }
    return(
        <View style={styles.rikka}>
            <Text style={styles.mainTitle}>คํานวณพื้นที่4เหลี่ยม</Text>

            <Text>กว้าง {width} ซม. ยาว {lenght} ซม. พี่นที่คือ {area} ตร. ซม.</Text>


            <TextInput 
            style={styles.textInput} 
            placeholder="กว้าง" 
            value={width.toString()}
            onChangeText={(w) => setWidth(Number(w))}/>

            <TextInput 
            style={styles.textInput} 
            placeholder="ยาว"
            value={lenght.toString()}
            onChangeText={(l) => setLenght(Number(l))}/>

            <Button title="คํานวณ" onPress={() => calSquare()} />

                <Button title="กลับหน้า 1" onPress={() => router.navigate('/')}/>
                <Button title="ไปหน้า 3" onPress={() => router.navigate('/p3')}/>   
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