import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles';
import { Props } from '../../../types';

const ItemCity = ({ item }: Props) => {
  const icon = item.current.condition.icon.startsWith('//')
    ? `https:${item.current.condition.icon}`
    : item.current.condition.icon;

  return (
    <View style={styles.cityCard}>
      <Text style={styles.cityName}>{item.location.name}</Text>

      <Image source={{ uri: icon }} style={styles.cityIcon} />

      <Text style={styles.cityTemp}>{Math.round(item.current.temp_c)}°</Text>

      <Text style={styles.cityCondition}>{item.current.condition.text}</Text>
    </View>
  );
};

export default React.memo(ItemCity);
