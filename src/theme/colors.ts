import { palette } from './palette';

export const lightColors = {
    bg: {
        primary: palette.grayLight,
        secondary: palette.grayLight,
    },
    text: {
        primary: palette.grayDark,
        secondary: palette.grayDark,
        title: palette.black,
    },
    textInput: {
        primary: palette.white,
    },
    picker: {
        primary: palette.grayDarkOpacity,
    },
    button: {
        primaryStart: palette.green,
        primaryEnd: palette.greenDark,
        primaryText: palette.white,
        secondaryBg: palette.white,
        secondaryBorder: palette.grayStroke,
        secondaryText: palette.black,
        inactiveBg: palette.grayDisabled,
        inactiveText: palette.grayDark,
    },
    tabBar: {
        primary: `${palette.white}91`,
    },
} as const;

export const darkColors: ThemeColors = {
    bg: {
        primary: palette.blackest,
        secondary: palette.blackest,
    },
    text: {
        primary: palette.grayDark,
        secondary: palette.white,
        title: palette.white,
    },
    textInput: {
        primary: palette.darkGray,
    },
    picker: {
        primary: palette.darkGray,
    },
    button: {
        primaryStart: palette.green,
        primaryEnd: palette.greenDark,
        primaryText: palette.white,
        secondaryBg: palette.darkGray,
        secondaryBorder: palette.grayStroke,
        secondaryText: palette.white,
        inactiveBg: palette.darkGray,
        inactiveText: palette.gray,
    },
    tabBar: {
        primary: `${palette.darkGray}91`,
    },
};

// Единый тип гарантирует, что в обеих темах одинаковый набор ключей
export type ThemeColors = {
    bg: { primary: string; secondary: string; };
    text: { primary: string; secondary: string; title: string };
    textInput: { primary: string; },
    picker: { primary: string; };
    button: {
        primaryStart: string;
        primaryEnd: string;
        primaryText: string;
        secondaryBg: string;
        secondaryBorder: string;
        secondaryText: string;
        inactiveBg: string;
        inactiveText: string;
    };
    tabBar: {
        primary: string;
    };
};
