import { createElement } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnboardingScreen from "../screens/Onboarding/OnboardingScreen";
import { createStaticNavigation } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MainScreen } from "../screens/Main";
import OnboardingStep2Screen from "../screens/Onboarding/OnboardingStep2Screen";
import { CashScreen } from "../screens/Cash";
import { AnalyticsScreen } from "../screens/Analytics";
import { BroteTabBar } from "./BroteTabBar";


const HomeTabs = createBottomTabNavigator({
    tabBar: (props) => createElement(BroteTabBar, props),
    screens: {
        Main: {
            screen: MainScreen,
            options: {
                headerShown: false,
            },
        },
        Cash: {
            screen: CashScreen,
            options: {
                headerShown: false,
            },
        },
        Analytics: {
            screen: AnalyticsScreen,
            options: {
                headerShown: false,
            },
        },
    },
});

const OnboardingStack = createNativeStackNavigator({
    screens: {
        OnboardingStep1: {
            screen: OnboardingScreen,
            options: {
                headerShown: false,
            },
        },
        OnboardingStep2: {
            screen: OnboardingStep2Screen,
            options: {
                headerShown: false,
            },
        },
    },
});

const RootStack = createNativeStackNavigator({
    screens: {
        Onboarding: {
            screen: OnboardingStack,
            options: {
                headerShown: false,
            },
        },
        Home: {
            screen: HomeTabs,
            options: {
                headerShown: false,
            },
        },
    },
});

export const Navigation = createStaticNavigation(RootStack);