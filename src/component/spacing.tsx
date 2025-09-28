import React from 'react';
import { StyleSheet, View } from 'react-native';

interface SpaceProps {
  height?: number;
}

export const SpacingComponent: React.FC<SpaceProps> = ({ height }) => {
  return <View style={[styles.space, { height: height }]} />;
};

const styles = StyleSheet.create({
  space: {
    height: 20,
  },
});
