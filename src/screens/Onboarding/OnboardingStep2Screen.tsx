import { View, ToastAndroid, StyleSheet, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/useTheme';
import { palette } from '../../theme/palette';
import { BroteButton } from '../../components/ui/BroteButton';
import FastImage from 'react-native-fast-image';
import { typography } from '../../theme/typography';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const LOGO_SIZE = 133;
const LOGO_RADIUS = 33;
const LOGO_ROTATION = '-26.45deg';
const LOGO_GLOW = `${palette.green}4D`;

const OnboardingStep2Screen = () => {
    const { colors } = useTheme();
    const { bottom, top } = useSafeAreaInsets();

    const [counterValue, setCounterValue] = useState(0);
    const navigation = useNavigation();
    return (
        <View style={[styles.container,
        { backgroundColor: colors.bg.primary, paddingBottom: 26 + bottom, paddingTop: top + 26 }]}>
            <View style={styles.content}>
                <Text style={[styles.title, { color: colors.text.title }]}>Сколько вы курили?</Text>
                <Text style={[styles.description, { color: colors.text.primary }]}>
                    Это поможет приложению посчитать, сколько сигарет вы уже не выкурили и сколько денег сэкономили
                </Text>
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
            <View style={styles.counterArea}>
                <Pressable onPress={() => setCounterValue(counterValue > 0 ? counterValue - 1 : 0)}>
                    <FastImage source={require('../../assets/images/minus.png')} style={styles.counterIcon} />
                </Pressable>

                <View style={[styles.counterValue, { backgroundColor: colors.textInput.primary }]}>
                    <Text style={[styles.counterValueText, { color: colors.text.title }]}>{counterValue}</Text>
                </View>
                <Pressable onPress={() => setCounterValue(counterValue + 1)}>
                    <FastImage source={require('../../assets/images/plus.png')} style={styles.counterIcon} />
                </Pressable>

            </View>
            <BroteButton title="Next" onPress={() => {
                navigation.navigate('Home');
            }} />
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
    counterArea: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flex: 1,
        gap: 16
    },
    counterIcon: {
        width: 54,
        height: 54,
    },
    counterValue: {
        flex: 1,
        height: 54,
        borderWidth: 2,
        borderColor: palette.green,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
    },
    counterValueText: {
        ...typography.h2,
    },
});

export default OnboardingStep2Screen;
