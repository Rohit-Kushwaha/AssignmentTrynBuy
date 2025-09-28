import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Progress from 'react-native-progress';
import { ImageComponent } from '../../../component/image_component';
import { SpacingComponent } from '../../../component/spacing';
import { AppImages } from '../../../utils/images';

interface CaptureImageViewProps {
  progress: number;
  onClose: () => void;
}

export const CaptureImageView: React.FC<CaptureImageViewProps> = ({
  progress,
  onClose,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.close}>
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.X}>X</Text>
        </TouchableOpacity>
      </View>
      <View>
        <ImageComponent source={AppImages.successImage} style={styles.image} />
        <SpacingComponent height={70} />
        <Text style={styles.titleText}>Selfie Captured Perfectly</Text>
        <Text style={styles.titleText}>
          Let's build your own fashion avatar
        </Text>
        <SpacingComponent height={50} />
        <Progress.Bar
          progress={progress}
          width={350}
          color="#000"
          unfilledColor="#e0e0e0"
          borderWidth={0}
          height={8}
          borderRadius={10}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  X: {
    fontSize: 24,
    fontWeight: '400',
  },
  close: {
    position: 'absolute',
    top: 60,
    right: 0,
    zIndex: 10,
  },
  container: {
    flex: 1,
    alignSelf: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  titleText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 10,
    color: '#555',
  },
});
