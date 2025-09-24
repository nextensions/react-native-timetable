import React, { FC, useContext } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';

import { getWeekdays } from '../utils/constants';
import { ConfigsContext, ThemeContext, LocaleContext } from './TimeTable';

const WeekdayText: FC<{
  textStyles: ViewStyle & TextStyle;
  cellStyles: ViewStyle;
  textHighlightStyles: TextStyle;
}> = ({ textStyles, cellStyles, textHighlightStyles }) => {
  const configs = useContext(ConfigsContext);
  const theme = useContext(ThemeContext);
  const locale = useContext(LocaleContext);
  const { cellWidth, numOfDays } = configs;
  const weekdays = getWeekdays(locale);
  const currentDay = new Date();
  const currentWeekday = currentDay.getDay() ? currentDay.getDay() : 7;
  const styles = getStyles({ cellWidth, theme });

  return (
    <>
      {Array.from({ length: numOfDays }, (_, i) => 1 + i).map((day) => {
        const differenceOfDate = day - currentWeekday;
        const thatDay = new Date();
        thatDay.setDate(new Date().getDate() + differenceOfDate);
        return (
          <View key={`weekday-${day}`} style={[styles.weekdayCell, cellStyles]}>
            <Text
              style={[
                styles.weekdayText,
                textStyles,
                currentWeekday === day && textHighlightStyles,
              ]}
            >
              {`${weekdays[day - 1]} ${thatDay.getDate()}`}
            </Text>
          </View>
        );
      })}
    </>
  );
};

const getStyles = ({ cellWidth }) =>
  StyleSheet.create({
    weekdayCell: {
      width: cellWidth,
      justifyContent: 'center',
      alignItems: 'center',
    },
    weekdayText: {
      fontSize: 11,
      color: 'white',
    },
  });

export default WeekdayText;
