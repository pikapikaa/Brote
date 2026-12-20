import { type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { typography } from '../../theme/typography';

export type BroteButtonVariant = 'primary' | 'secondary' | 'inactive';

export type BroteButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  title?: string;
  children?: ReactNode;
  variant?: BroteButtonVariant;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  gradientColors?: readonly [string, string];
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

const BUTTON_HEIGHT = 68;
const BUTTON_RADIUS = 99;
const GRADIENT_ANGLE = 162;

export function BroteButton({
  title,
  children,
  variant = 'primary',
  disabled = false,
  backgroundColor,
  textColor,
  borderColor,
  gradientColors,
  leftIcon,
  rightIcon,
  fullWidth = true,
  style,
  textStyle,
  ...pressableProps
}: BroteButtonProps) {
  const { colors } = useTheme();

  const isInactive = disabled || variant === 'inactive';
  const resolvedVariant: BroteButtonVariant = isInactive
    ? 'inactive'
    : variant;

  const themeButton = colors.button;
  const resolvedTextColor =
    textColor ??
    (resolvedVariant === 'primary'
      ? themeButton.primaryText
      : resolvedVariant === 'secondary'
        ? themeButton.secondaryText
        : themeButton.inactiveText);

  const resolvedBorderColor =
    borderColor ??
    (resolvedVariant === 'secondary' ? themeButton.secondaryBorder : undefined);

  const resolvedSolidBackground =
    backgroundColor ??
    (resolvedVariant === 'primary'
      ? themeButton.primaryStart
      : resolvedVariant === 'secondary'
        ? themeButton.secondaryBg
        : themeButton.inactiveBg);

  const resolvedGradient =
    gradientColors ??
    (resolvedVariant === 'primary' && backgroundColor == null
      ? ([themeButton.primaryStart, themeButton.primaryEnd] as const)
      : undefined);

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || variant === 'inactive'}
      style={({ pressed }) => [
        styles.button,
        fullWidth && styles.fullWidth,
        {
          backgroundColor: resolvedSolidBackground,
          backgroundImage: resolvedGradient
            ? `linear-gradient(${GRADIENT_ANGLE}deg, ${resolvedGradient[0]}, ${resolvedGradient[1]})`
            : undefined,
          borderColor: resolvedBorderColor ?? 'transparent',
          borderWidth: resolvedBorderColor ? 1 : 0,
          opacity: pressed && !isInactive ? 0.86 : 1,
        },
        style,
      ]}
      {...pressableProps}
    >
      <View style={styles.content}>
        {leftIcon}
        {children ?? (
          <Text style={[styles.label, { color: resolvedTextColor }, textStyle]}>
            {title}
          </Text>
        )}
        {rightIcon}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: BUTTON_HEIGHT,
    paddingHorizontal: 12,
    borderRadius: BUTTON_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fullWidth: {
    alignSelf: 'stretch',
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  label: {
    ...typography.h2,
    textAlign: 'center',
    includeFontPadding: false,
  },
});
