import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MainScreen = () => {
    const { top } = useSafeAreaInsets();
    return (
        <View style={[styles.container, { paddingTop: top }]}>
            <Text>Main Screen</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
    },
});

export default MainScreen;