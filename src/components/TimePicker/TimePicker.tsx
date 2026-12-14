import React, {
    memo,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import {
    Animated,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
    type ListRenderItemInfo,
    type StyleProp,
    type ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { fontFamily } from '../../theme/typography';
import { palette } from '../../theme/palette';

const VIEWPORT_HEIGHT = 141;
const ITEM_HEIGHT = 57;
const SIDE_PADDING = (VIEWPORT_HEIGHT - ITEM_HEIGHT) / 2;
const DATE_GAP = 24;
const GROUP_GAP = 50;
const LABEL_GAP = 16;

const DAY_WIDTH = 28;
const MONTH_WIDTH = 28;
const YEAR_WIDTH = 58;
const TIME_WIDTH = 28;

export type TimePickerProps = {
    value?: Date;
    defaultValue?: Date;
    onChange?: (date: Date) => void;
    minimumDate?: Date;
    maximumDate?: Date;
    label?: string | null;
    style?: StyleProp<ViewStyle>;
};

type WheelColumnProps = {
    data: string[];
    selectedIndex: number;
    onChange: (index: number) => void;
    width: number;
    selectedColor: string;
    idleColor: string;
};

type WheelItemProps = {
    label: string;
    index: number;
    scrollY: Animated.Value;
    selectedColor: string;
    idleColor: string;
    selected: boolean;
    onPress: (index: number) => void;
};

function pad2(value: number) {
    return value < 10 ? `0${value}` : String(value);
}

function daysInMonth(year: number, monthIndex: number) {
    return new Date(year, monthIndex + 1, 0).getDate();
}

function startOfMinute(date: Date) {
    return new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        date.getHours(),
        date.getMinutes(),
        0,
        0,
    );
}

function clampDate(date: Date, minimumDate?: Date, maximumDate?: Date) {
    let time = startOfMinute(date).getTime();
    if (minimumDate) {
        time = Math.max(time, startOfMinute(minimumDate).getTime());
    }
    if (maximumDate) {
        time = Math.min(time, startOfMinute(maximumDate).getTime());
    }
    return new Date(time);
}

function composeDate(
    year: number,
    monthIndex: number,
    day: number,
    hour: number,
    minute: number,
) {
    const safeDay = Math.min(day, daysInMonth(year, monthIndex));
    return new Date(year, monthIndex, safeDay, hour, minute, 0, 0);
}

function range(from: number, to: number) {
    const items: number[] = [];
    for (let value = from; value <= to; value += 1) {
        items.push(value);
    }
    return items;
}

function WheelSpacer() {
    return <View style={styles.spacer} />;
}

const WheelItem = memo(function WheelItem({
    label,
    index,
    scrollY,
    selectedColor,
    idleColor,
    selected,
    onPress,
}: WheelItemProps) {
    const selectedOpacity = useMemo(
        () =>
            scrollY.interpolate({
                inputRange: [
                    (index - 1) * ITEM_HEIGHT,
                    index * ITEM_HEIGHT,
                    (index + 1) * ITEM_HEIGHT,
                ],
                outputRange: [0, 1, 0],
                extrapolate: 'clamp',
            }),
        [index, scrollY],
    );
    const idleOpacity = useMemo(
        () =>
            scrollY.interpolate({
                inputRange: [
                    (index - 1) * ITEM_HEIGHT,
                    index * ITEM_HEIGHT,
                    (index + 1) * ITEM_HEIGHT,
                ],
                outputRange: [1, 0, 1],
                extrapolate: 'clamp',
            }),
        [index, scrollY],
    );

    const handlePress = useCallback(() => {
        onPress(index);
    }, [index, onPress]);

    return (
        <Pressable
            onPress={handlePress}
            style={styles.item}
            accessibilityRole="button"
            accessibilityState={{ selected }}
        >
            <Animated.Text
                style={[
                    styles.itemText,
                    { color: idleColor, opacity: idleOpacity },
                ]}
            >
                {label}
            </Animated.Text>
            <Animated.Text
                style={[
                    styles.itemText,
                    styles.itemTextSelected,
                    { color: selectedColor, opacity: selectedOpacity },
                ]}
            >
                {label}
            </Animated.Text>
        </Pressable>
    );
});

const WheelColumn = memo(function WheelColumn({
    data,
    selectedIndex,
    onChange,
    width,
    selectedColor,
    idleColor,
}: WheelColumnProps) {
    const listRef = useRef<FlatList<string>>(null);
    const indexRef = useRef(selectedIndex);
    const draggingRef = useRef(false);
    const scrollY = useRef(
        new Animated.Value(selectedIndex * ITEM_HEIGHT),
    ).current;

    const scrollToIndex = useCallback((index: number, animated: boolean) => {
        listRef.current?.scrollToOffset({
            offset: index * ITEM_HEIGHT,
            animated,
        });
    }, []);

    const syncScrollPosition = useCallback(() => {
        if (draggingRef.current) {
            return;
        }
        scrollY.setValue(indexRef.current * ITEM_HEIGHT);
        scrollToIndex(indexRef.current, false);
    }, [scrollToIndex, scrollY]);

    const onScroll = useMemo(
        () =>
            Animated.event(
                [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                { useNativeDriver: true },
            ),
        [scrollY],
    );

    const getItemLayout = useCallback(
        (_: ArrayLike<string> | null | undefined, index: number) => ({
            length: ITEM_HEIGHT,
            offset: SIDE_PADDING + ITEM_HEIGHT * index,
            index,
        }),
        [],
    );

    const selectIndex = useCallback(
        (index: number) => {
            draggingRef.current = false;
            indexRef.current = index;
            scrollToIndex(index, true);
            onChange(index);
        },
        [onChange, scrollToIndex],
    );

    const renderItem = useCallback(
        ({ item, index }: ListRenderItemInfo<string>) => (
            <WheelItem
                label={item}
                index={index}
                scrollY={scrollY}
                selectedColor={selectedColor}
                idleColor={idleColor}
                selected={index === selectedIndex}
                onPress={selectIndex}
            />
        ),
        [idleColor, scrollY, selectIndex, selectedColor, selectedIndex],
    );

    const keyExtractor = useCallback(
        (item: string, index: number) => `${item}-${index}`,
        [],
    );

    useEffect(() => {
        indexRef.current = selectedIndex;
        syncScrollPosition();
        const frame = requestAnimationFrame(syncScrollPosition);
        return () => cancelAnimationFrame(frame);
    }, [syncScrollPosition, selectedIndex, data.length]);

    const settle = useCallback(
        (offsetY: number) => {
            const nextIndex = Math.max(
                0,
                Math.min(data.length - 1, Math.round(offsetY / ITEM_HEIGHT)),
            );
            draggingRef.current = false;
            scrollToIndex(nextIndex, true);
            if (nextIndex !== indexRef.current) {
                indexRef.current = nextIndex;
                onChange(nextIndex);
            }
        },
        [data.length, onChange, scrollToIndex],
    );

    return (
        <View style={[styles.column, { width }]}>
            <Animated.FlatList
                ref={listRef}
                data={data}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                getItemLayout={getItemLayout}
                style={styles.columnScroll}
                ListHeaderComponent={WheelSpacer}
                ListFooterComponent={WheelSpacer}
                showsVerticalScrollIndicator={false}
                snapToInterval={ITEM_HEIGHT}
                decelerationRate="fast"
                disableIntervalMomentum
                nestedScrollEnabled
                scrollEventThrottle={16}
                onScroll={onScroll}
                onScrollBeginDrag={() => {
                    draggingRef.current = true;
                }}
                onMomentumScrollEnd={event =>
                    settle(event.nativeEvent.contentOffset.y)
                }
                onScrollEndDrag={event => {
                    const velocityY = event.nativeEvent.velocity?.y ?? 0;
                    if (Math.abs(velocityY) < 0.05) {
                        settle(event.nativeEvent.contentOffset.y);
                    }
                }}
                extraData={selectedIndex}
                initialScrollIndex={Math.max(0, selectedIndex - 2)}
                initialNumToRender={9}
                maxToRenderPerBatch={9}
                windowSize={5}
                updateCellsBatchingPeriod={16}
                removeClippedSubviews
                contentOffset={{ x: 0, y: selectedIndex * ITEM_HEIGHT }}
                onLayout={syncScrollPosition}
                onContentSizeChange={syncScrollPosition}
            />
        </View>
    );
});

const TimePicker = ({
    value,
    defaultValue,
    onChange,
    minimumDate,
    maximumDate,
    label = 'ДАТА И ВРЕМЯ ОТКАЗА',
    style,
}: TimePickerProps) => {
    const { colors } = useTheme();
    const isControlled = value != null;
    const fallbackMaximumDate = useRef(new Date()).current;
    const resolvedMaximumDate = maximumDate ?? fallbackMaximumDate;
    const [innerValue, setInnerValue] = useState(() =>
        clampDate(
            defaultValue ?? new Date(),
            minimumDate,
            resolvedMaximumDate,
        ),
    );

    const current = clampDate(
        isControlled ? value : innerValue,
        minimumDate,
        resolvedMaximumDate,
    );

    const year = current.getFullYear();
    const monthIndex = current.getMonth();
    const day = current.getDate();
    const hour = current.getHours();
    const minute = current.getMinutes();

    const minYear = (minimumDate ?? new Date(year - 10, 0, 1)).getFullYear();
    const maxYear = resolvedMaximumDate.getFullYear();

    const years = useMemo(
        () => range(Math.min(minYear, maxYear), Math.max(minYear, maxYear)),
        [maxYear, minYear],
    );
    const months = useMemo(() => range(1, 12), []);
    const days = useMemo(
        () => range(1, daysInMonth(year, monthIndex)),
        [monthIndex, year],
    );
    const hours = useMemo(() => range(0, 23), []);
    const minutes = useMemo(() => range(0, 59), []);

    const commit = useCallback(
        (next: Date) => {
            const clamped = clampDate(next, minimumDate, resolvedMaximumDate);
            if (!isControlled) {
                setInnerValue(clamped);
            }
            onChange?.(clamped);
        },
        [isControlled, minimumDate, onChange, resolvedMaximumDate],
    );

    const yearLabels = useMemo(() => years.map(String), [years]);
    const monthLabels = useMemo(() => months.map(pad2), [months]);
    const dayLabels = useMemo(() => days.map(pad2), [days]);
    const hourLabels = useMemo(() => hours.map(pad2), [hours]);
    const minuteLabels = useMemo(() => minutes.map(pad2), [minutes]);

    const selectedColor = palette.green;
    const idleColor = colors.picker.primary;

    const onDayChange = useCallback(
        (index: number) => {
            commit(
                composeDate(year, monthIndex, days[index] ?? day, hour, minute),
            );
        },
        [commit, day, days, hour, minute, monthIndex, year],
    );
    const onMonthChange = useCallback(
        (index: number) => {
            commit(composeDate(year, index, day, hour, minute));
        },
        [commit, day, hour, minute, year],
    );
    const onYearChange = useCallback(
        (index: number) => {
            commit(
                composeDate(years[index] ?? year, monthIndex, day, hour, minute),
            );
        },
        [commit, day, hour, minute, monthIndex, year, years],
    );
    const onHourChange = useCallback(
        (index: number) => {
            commit(
                composeDate(year, monthIndex, day, hours[index] ?? hour, minute),
            );
        },
        [commit, day, hour, hours, minute, monthIndex, year],
    );
    const onMinuteChange = useCallback(
        (index: number) => {
            commit(
                composeDate(
                    year,
                    monthIndex,
                    day,
                    hour,
                    minutes[index] ?? minute,
                ),
            );
        },
        [commit, day, hour, minute, minutes, monthIndex, year],
    );

    return (
        <View style={[styles.root, style]}>
            {label ? (
                <Text style={[styles.label, { color: colors.text.primary }]}>
                    {label}
                </Text>
            ) : null}
            <View style={styles.wheels}>
                <View style={styles.group}>
                    <WheelColumn
                        data={dayLabels}
                        selectedIndex={Math.max(0, days.indexOf(day))}
                        width={DAY_WIDTH}
                        selectedColor={selectedColor}
                        idleColor={idleColor}
                        onChange={onDayChange}
                    />
                    <WheelColumn
                        data={monthLabels}
                        selectedIndex={monthIndex}
                        width={MONTH_WIDTH}
                        selectedColor={selectedColor}
                        idleColor={idleColor}
                        onChange={onMonthChange}
                    />
                    <WheelColumn
                        data={yearLabels}
                        selectedIndex={Math.max(0, years.indexOf(year))}
                        width={YEAR_WIDTH}
                        selectedColor={selectedColor}
                        idleColor={idleColor}
                        onChange={onYearChange}
                    />
                </View>
                <View style={styles.group}>
                    <WheelColumn
                        data={hourLabels}
                        selectedIndex={hour}
                        width={TIME_WIDTH}
                        selectedColor={selectedColor}
                        idleColor={idleColor}
                        onChange={onHourChange}
                    />
                    <WheelColumn
                        data={minuteLabels}
                        selectedIndex={minute}
                        width={TIME_WIDTH}
                        selectedColor={selectedColor}
                        idleColor={idleColor}
                        onChange={onMinuteChange}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        width: '100%',
        alignItems: 'center',
        gap: LABEL_GAP,
    },
    label: {
        fontFamily: fontFamily.regular,
        fontSize: 12,
        lineHeight: 16,
        textAlign: 'center',
        includeFontPadding: false,
    },
    wheels: {
        width: '100%',
        height: VIEWPORT_HEIGHT,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: GROUP_GAP,
    },
    group: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: DATE_GAP,
    },
    column: {
        height: VIEWPORT_HEIGHT,
        overflow: 'hidden',
        flexGrow: 0,
        flexShrink: 0,
    },
    columnScroll: {
        width: '100%',
        height: VIEWPORT_HEIGHT,
        flexGrow: 0,
        flexShrink: 0,
    },
    spacer: {
        height: SIDE_PADDING,
    },
    item: {
        height: ITEM_HEIGHT,
        alignItems: 'center',
        justifyContent: 'center',
    },
    itemText: {
        fontFamily: fontFamily.bold,
        fontSize: 22,
        lineHeight: 27,
        textAlign: 'center',
        includeFontPadding: false,
    },
    itemTextSelected: {
        position: 'absolute',
    },
});

export default TimePicker;
