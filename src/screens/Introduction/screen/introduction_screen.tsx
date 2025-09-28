import { View, StyleSheet } from 'react-native';
import { RootStackParamList } from '../../../Route/route';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ImageComponent } from '../../../component/image_component';
import { AppImages } from '../../../utils/images';
import { TextBoxWithButton } from '../component/component';

type ScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'IntroductionScreen'
>;

export const IntroductionScreen: React.FC<ScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View style={styles.introductionScreenContainer}>
          {/* Spacing */}
          <View style={styles.spacing} />
          {/* Image */}
          <ImageComponent
            source={AppImages.ladyImage}
            style={styles.image}
            resizeMode="contain"
          />
          {/* Text and Button */}
          <TextBoxWithButton
            onPress={() => {
              navigation.navigate('FaceUploadScreen');
            }}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  introductionScreenContainer: {
    padding: 20,
  },
  image: {
    width: '100%',
    height: 500,
  },
  spacing: {
    height: 20,
  },
});
