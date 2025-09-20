import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from '../styles/style';

const Square = ({ value, onPress }) => {
  const textColor = value === 'X' ? '#3498db' : '#e74c3c';
  return (
    <TouchableOpacity style={styles.square} onPress={onPress} activeOpacity={0.7}>
      <Text style={[styles.squareText, { color: textColor }]}>{value}</Text>
    </TouchableOpacity>
  );
};

export default Square;