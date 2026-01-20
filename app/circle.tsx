import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";


export default function Reactangle() {


    const [area, setArea] = useState(0)
    const [R, setWidth] = useState(0)

    function rectangleCal() {
        var result = 4 * 22/7 * R ** 2
        setArea(result)
    }


    return (
        <View style={styles.box}>
            
            <Text style={styles.TextTitle}>พื้นที่ผิวทรงกลม</Text>


            <Text style={styles.textcolor}>พื้นที่ผิวทรงกลม คือ {area.toFixed(2)} ตร.ซม</Text>


            <TextInput style={styles.textInput}
                placeholder="กรอกความกว้าง"
                placeholderTextColor="white"
                value={R.toString()}
                onChangeText={(w) => setWidth(Number(w))}
            />

            <Button title="คำนวณ" onPress={() => rectangleCal()} />
        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        flex: 1,
        backgroundColor: "skyblue",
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