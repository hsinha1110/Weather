import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles';
import { Props } from '../../../types';

const ItemHourly = ({ item }: Props) => {
  return (
    <View style={styles.hourlyCard}>
      <Text style={styles.hourlyTime}>{item.time.split(' ')[1]}</Text>
      <Image
        source={{ uri: `https:${item.condition.icon}` }}
        style={styles.hourlyIcon}
      />
      <Text style={styles.hourlyTemp}>{item.temp_c}°</Text>
    </View>
  );
};

export default React.memo(ItemHourly);
