import { View, Image, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/useTheme';
import { palette } from '../../theme/palette';
import { BroteButton } from '../../components/ui/BroteButton';
import FastImage from 'react-native-fast-image';

const LOGO_SIZE = 133;
const LOGO_RADIUS = 33;
const LOGO_ROTATION = '-26.45deg';
const LOGO_GLOW = `${palette.green}4D`;

const OnboardingScreen = () => {
    const { colors } = useTheme();
    const { bottom } = useSafeAreaInsets();
    return (
        <View style={[styles.container, { backgroundColor: colors.bg.primary, paddingBottom: 26 + bottom }]}>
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
        paddingVertical: 26,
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
});

export default OnboardingScreen;
