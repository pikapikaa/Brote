import { View, Image, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/useTheme';
import { palette } from '../../theme/palette';
import { BroteButton } from '../../components/ui/BroteButton';
import FastImage from 'react-native-fast-image';
import { typography } from '../../theme/typography';

const LOGO_SIZE = 133;
const LOGO_RADIUS = 33;
const LOGO_ROTATION = '-26.45deg';
const LOGO_GLOW = `${palette.green}4D`;

const OnboardingScreen = () => {
    const { colors } = useTheme();
    const { bottom, top } = useSafeAreaInsets();
    return (
        <View style={[styles.container,
        { backgroundColor: colors.bg.primary, paddingBottom: 26 + bottom, paddingTop: top + 26 }]}>
            <View style={styles.content}>
                <Text style={[styles.title, { color: colors.text.title }]}>Выберите дату и время</Text>
                <Text style={[styles.description, { color: colors.text.primary }]}>Сообщите дату отказа. Мы подсчитаем часы без табака, невыкуренные сигареты и улучшения здоровья</Text>
            </View>
            <View style={styles.logoArea}>
                <View style={styles.logoGlow}>
                    <View style={styles.logoClip}>
                        <FastImage
                            source={require('../../assets/images/logo.png')}
                            style={styles.logo}
                        />
                    </View>
                </View>
            </View>
            <BroteButton title="Next" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 18,
    },
    logoArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoGlow: {
        width: LOGO_SIZE,
        height: LOGO_SIZE,
        borderRadius: LOGO_RADIUS,
        backgroundColor: palette.green,
        overflow: 'visible',
        boxShadow: [
            {
                offsetX: 0,
                offsetY: 0,
                blurRadius: 64.7,
                spreadDistance: 32,
                color: LOGO_GLOW,
            },
        ],
        transform: [{ rotate: LOGO_ROTATION }],
    },
    logoClip: {
        width: LOGO_SIZE,
        height: LOGO_SIZE,
        borderRadius: LOGO_RADIUS,
        overflow: 'hidden',
    },
    logo: {
        width: LOGO_SIZE,
        height: LOGO_SIZE,
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
    },
    title: {
        ...typography.h1,
    },
    description: {
        ...typography.body,
        textAlign: 'center',
    },
});

export default OnboardingScreen;
