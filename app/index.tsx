import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

 export default function App(){

    const router = useRouter()
    return(
        <View style={styles.rikka}>
            <Text style={styles.mainTitle}>หน้าแรก</Text>
            <Button title="ไปหน้า 2" onPress={() => router.navigate('/square')}/>
        </View>
    ) 
 }

 const styles = StyleSheet.create({
    rikka:{
        flex: 1,
        backgroundColor:"lightsalmon",
        justifyContent: "center",
        alignItems: "center"
    },
    mainTitle:{
        fontSize:50,
        fontWeight:"700"
        
    }
 })