import React from 'react';
import {
  Image,
  StyleSheet,
  ImageStyle,
  ImageSourcePropType,
  ImageResizeMode,
} from 'react-native';

interface ImageProps {
  style?: ImageStyle | ImageStyle[];
  source: ImageSourcePropType;
  resizeMode?: ImageResizeMode | undefined;
}

export const ImageComponent: React.FC<ImageProps> = ({
  style,
  source,
  resizeMode,
}) => {
  return (
    <Image
      source={source}
      style={[styles.image, style]}
      resizeMode={resizeMode}
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 500,
  },
});
