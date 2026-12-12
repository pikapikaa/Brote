import { TextStyle } from 'react-native';

// 1. Базовые семейства (имена должны совпадать с именами файлов без .ttf)
export const fontFamily = {
    regular: 'Manrope-Regular',
    medium: 'Manrope-Medium',
    semiBold: 'Manrope-SemiBold',
    bold: 'Manrope-Bold',
    extraBold: 'Manrope-ExtraBold',
} as const;

// 2. Семантические стили текста (из текстовых стилей Фигмы)
export const typography = {
    h1: {
        fontFamily: fontFamily.extraBold,
        fontSize: 26,
        lineHeight: 34,
    },
    h2: {
        fontFamily: fontFamily.semiBold,
        fontSize: 22,
        lineHeight: 28,
    },
    body: {
        fontFamily: fontFamily.regular,
        fontSize: 16,
        lineHeight: 22,
    },
    bodyMedium: {
        fontFamily: fontFamily.medium,
        fontSize: 16,
        lineHeight: 22,
    },
    caption: {
        fontFamily: fontFamily.regular,
        fontSize: 13,
        lineHeight: 18,
    },
    button: {
        fontFamily: fontFamily.semiBold,
        fontSize: 16,
        lineHeight: 20,
    },
} satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
