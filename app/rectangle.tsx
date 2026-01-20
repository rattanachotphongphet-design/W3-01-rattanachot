import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";


export default function Reactangle() {


    const [area, setArea] = useState(0)
    const [width, setWidth] = useState(0)
    const [length, setLength] = useState(0)

    function rectangleCal() {
        var result = width * length
        setArea(result)
    }


    return (
        <View style={styles.box}>

            <Text style={styles.TextTitle}>คำนวนพื้นที่สี่เหลี่ยม</Text>
            
        <View>
            <Text>ความกว้าง คือ {width} ซม.</Text>
            <Text>ความยาว คือ {length} ซม. </Text>
            <Text>พื้นที่สี่เหลี่ยม คือ {area} ตร.ซม</Text>
        </View>



            <TextInput style={styles.textInput}
                placeholder="กรอกความกว้าง"
                placeholderTextColor="white"
                value={width.toString()}
                onChangeText={(w) => setWidth(Number(w))}
            />

            <TextInput style={styles.textInput}
                placeholder="กรอกความยาว"
                placeholderTextColor="white"
                value={length.toString()}
                onChangeText={(l) => setLength(Number(l))}
            />

            <Button title="คำนวณ" onPress={() => rectangleCal()}/>

        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        flex: 1,
        backgroundColor: "pink",
        justifyContent: "center",
        alignItems: "center",
        gap: 10
    },
    TextTitle: {
        fontSize: 25,
        fontWeight: "700",
        color: "white"
    },
    textInput: {
        borderWidth: 3,
        borderColor: "white",
        width: "80%",
        borderRadius: 20
    },
    
     textcolor:{
        color: "white",
        fontSize: 20,
        fontWeight: "700"
    }
})