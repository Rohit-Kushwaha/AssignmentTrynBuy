import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../Route/route';
import {
  ImagePickerResponse,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import { SpacingComponent } from '../../../component/spacing';
import {
  AddPhotoText,
  FaceUploadComponent,
  FacialAttributesText,
} from '../component/component';

type ScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'FaceUploadScreen'
>;

export const FaceUploadScreen: React.FC<ScreenProps> = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const pickFromGallery = () => {
    launchImageLibrary(
      { mediaType: 'photo', quality: 1 },
      (response: ImagePickerResponse) => {
        if (response.assets && response.assets.length > 0) {
          setSelectedImage(response.assets[0].uri || null);
        }
      },
    );
  };

  const takeSelfie = () => {
    launchCamera(
      { mediaType: 'photo', quality: 1 },
      (response: ImagePickerResponse) => {
        if (response.assets && response.assets.length > 0) {
          setSelectedImage(response.assets[0].uri || null);
        }
      },
    );
  };

  const uploadImage = () => {
    if (selectedImage) {
      navigation.push('CaptureImageScreen');
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View style={styles.faceUploadScreen}>
          <FacialAttributesText />
          <AddPhotoText />
          {/* Divider Style */}
          <View style={styles.dividerStyle} />
          {/* Spacing */}
          <SpacingComponent height={200} />
          {/* Face Upload Component */}
          <FaceUploadComponent
            selectedImage={selectedImage}
            pickFromGallery={pickFromGallery}
            takeSelfie={takeSelfie}
            uploadImage={uploadImage}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  faceUploadScreen: {},

  dividerStyle: {
    borderWidth: 0.5,
    borderColor: '#bab6b6',
  },
});
