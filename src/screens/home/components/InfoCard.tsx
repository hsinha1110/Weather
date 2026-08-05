import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles';
import { InfoCardProps } from '../../../types';

const InfoCard = ({ title, value }: InfoCardProps) => {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
};

export default React.memo(InfoCard);
