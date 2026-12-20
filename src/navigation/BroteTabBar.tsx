import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useTheme } from "../theme/useTheme";
import { typography } from "../theme/typography";
import FastImage from "react-native-fast-image";

export const BroteTabBar = ({
    state,
    descriptors,
    navigation,
    insets,
}: BottomTabBarProps) => {
    const { colors } = useTheme();

    const renderIcon = (_routeName: string, isFocused: boolean) => {
        const icon = _routeName === "Main" ? require("../assets/images/buildings_normal.png") :
            _routeName === "Cash" ? require("../assets/images/finance_normal.png") :
                require("../assets/images/charts_normal.png");
        return (
            <View
                style={[
                    styles.iconPlaceholder,
                    {
                        backgroundColor: isFocused
                            ? `${colors.button.primaryStart}0D`
                            : `${colors.button.primaryText}`,
                    },
                ]}
            >
                <FastImage
                    source={icon}
                    style={styles.icon}
                    tintColor={isFocused
                        ? colors.button.primaryStart
                        : colors.button.inactiveText}
                />
            </View>
        );
    };

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: colors.textInput.primary,
                    borderTopColor: colors.button.secondaryBorder,
                    marginBottom: Math.max(insets.bottom, 12) + 26,
                },
            ]}
        >
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: "tabPress",
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name, route.params);
                    }
                };

                const onLongPress = () => {
                    navigation.emit({
                        type: "tabLongPress",
                        target: route.key,
                    });
                };

                return (
                    <Pressable
                        key={route.key}
                        accessibilityRole="button"
                        accessibilityState={isFocused ? { selected: true } : {}}
                        accessibilityLabel={options.tabBarAccessibilityLabel}
                        testID={options.tabBarButtonTestID}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        style={styles.tabItem}
                    >
                        {renderIcon(route.name, isFocused)}
                    </Pressable>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        borderRadius: 99,
        width: 204,
        height: 68,
        alignSelf: "center",
    },
    tabItem: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
    },
    iconPlaceholder: {
        width: 52,
        height: 52,
        borderRadius: 99,
        alignItems: "center",
        justifyContent: "center",
    },
    label: {
        ...typography.caption,
    },
    icon: {
        width: 24,
        height: 24,
    },
});
