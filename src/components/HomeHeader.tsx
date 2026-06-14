import { colors } from "@/styles/global";
import { StyleSheet, Text, View } from "react-native";
import { globalStyles } from "@/styles/global";

export default function HomeHeader() {
    const rawDate = new Date().toLocaleDateString('pt-BR', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    });

    const currentDate = rawDate.charAt(0).toUpperCase() + rawDate.slice(1);


    return (
        <View style={globalStyles.header}>
            <Text style={styles.date}>{currentDate}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    date: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 4,
        marginBottom: 30,
        fontFamily: 'Outfit_400Regular',
    },
});