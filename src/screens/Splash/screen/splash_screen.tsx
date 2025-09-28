import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import * as Progress from 'react-native-progress';
import RNBootSplash from 'react-native-bootsplash';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../Route/route';
import { ImageComponent } from '../../../component/image_component';
import { LoadingBrandsText } from '../component/component';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'SplashScreen'>;

export const SplashScreen: React.FC<ScreenProps> = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    RNBootSplash.hide({ fade: true });
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 1) {
          clearInterval(interval);
          navigation.replace('IntroductionScreen');
          return 1;
        }
        return prev + 0.1;
      });
    }, 500);

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, [navigation]);

  return (
    <View style={styles.splashContainer}>
      {/* App Logo Image */}
      <ImageComponent
        source={require('../../../images/splash.png')}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Loader Section */}
      <View style={styles.loaderContainer}>
        {/* Loader Brands Text */}
        <LoadingBrandsText />
        {/* Progress Bar */}
        <Progress.Bar
          progress={progress}
          width={250}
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
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 40,
  },
  loaderContainer: {
    alignItems: 'center',
  },
});
