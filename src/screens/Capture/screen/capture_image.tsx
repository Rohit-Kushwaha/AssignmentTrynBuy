import React, { useEffect, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../Route/route';
import { CaptureImageView } from '../component/component';

type ScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'CaptureImageScreen'
>;

export const CaptureImageScreen: React.FC<ScreenProps> = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  const navigateBack = () => {
    navigation.pop();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 1) {
          clearInterval(interval);
          navigation.replace('HomeTabs');

          return 1;
        }
        return prev + 0.1;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [navigation]);

  return <CaptureImageView progress={progress} onClose={navigateBack} />;
};
