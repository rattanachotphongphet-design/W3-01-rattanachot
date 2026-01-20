import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";


export default function App() {

    const router = useRouter()

    return (
        <View style={styles.box}>
            <Text style={styles.TextTitle}>HOME</Text>
            <Button title="คำนวนพื้นที่สี่เหลี่ยม" onPress={() => router.navigate('/rectangle')} />
            <Button title="คำนวนพื้นที่ผิวทรงกลม" onPress={() => router.navigate('/circle')} />
        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        flex: 1,
        backgroundColor: "pink",
        justifyContent: "center",
        alignItems: "center",
        gap:20
    },
    TextTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "white"
    }

    
})