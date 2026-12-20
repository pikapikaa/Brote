import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { palette } from '../../theme/palette';
import { typography } from '../../theme/typography';

export const BroteInput = ({ style, ...props }: TextInputProps) => {
    const { colors } = useTheme();

    return (
        <TextInput
            placeholderTextColor={palette.gray}
            {...props}
            style={[
                styles.input,
                { backgroundColor: colors.textInput.primary, color: colors.text.title },
                style,
            ]}
        />
    );
};

const styles = StyleSheet.create({
    input: {
        width: '100%',
        paddingVertical: 17,
        paddingHorizontal: 12,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: palette.greenBorder,
        ...typography.h2,
    },
});
