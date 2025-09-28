import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ImageComponent } from '../../../component/image_component';
import { SpacingComponent } from '../../../component/spacing';
import { AppStrings } from '../../../utils/strings';
import { AppImages } from '../../../utils/images';

interface FaceUploadComponentProps {
  selectedImage: string | null;
  pickFromGallery: () => void;
  takeSelfie: () => void;
  uploadImage: () => void;
}

export const FaceUploadComponent: React.FC<FaceUploadComponentProps> = ({
  selectedImage,
  pickFromGallery,
  takeSelfie,
  uploadImage,
}) => {
  return (
    <View>
      {selectedImage ? (
        <ImageComponent
          source={{ uri: selectedImage }}
          style={styles.uploadImageStyle}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.addShadow}>
          <Text style={styles.add}>+</Text>
        </View>
      )}

      <Text style={selectedImage ? styles.textStyle : styles.addHeight}>
        {selectedImage ? 'Preview' : 'Add an image'}
      </Text>

      <SpacingComponent height={50} />

      <View style={styles.cameraAndGalleryContainer}>
        <TouchableOpacity
          onPress={pickFromGallery}
          style={styles.buttonWrapper}
        >
          <ImageComponent
            source={AppImages.photoImage}
            style={styles.image}
            resizeMode="contain"
          />
          <SpacingComponent height={10} />
          <GalleryText />
        </TouchableOpacity>

        <TouchableOpacity onPress={takeSelfie} style={styles.buttonWrapper}>
          <ImageComponent
            source={AppImages.cameraImage}
            style={styles.image}
            resizeMode="contain"
          />
          <SpacingComponent height={10} />
          <SelfieText />
        </TouchableOpacity>
      </View>

      {selectedImage && (
        <TouchableOpacity style={styles.uploadButton} onPress={uploadImage}>
          <UploadText />
        </TouchableOpacity>
      )}
    </View>
  );
};

export const FacialAttributesText: React.FC = () => {
  return (
    <Text style={styles.facialTextStyle}>
      {AppStrings.facialAttributesText}
    </Text>
  );
};

export const AddPhotoText: React.FC = () => {
  return <Text style={styles.letAddTextStyle}>{AppStrings.addPhotoText}</Text>;
};

export const GalleryText: React.FC = () => {
  return (
    <Text style={styles.galleryAndCameraStyle}>{AppStrings.galleryText}</Text>
  );
};

export const SelfieText: React.FC = () => {
  return (
    <Text style={styles.galleryAndCameraStyle}>{AppStrings.selfieText}</Text>
  );
};

export const UploadText: React.FC = () => {
  return <Text style={styles.uploadButtonText}>{AppStrings.uploadText}</Text>;
};

const styles = StyleSheet.create({
  facialTextStyle: {
    paddingHorizontal: 20,
    fontWeight: '100',
    fontSize: 14,
    color: 'grey',
  },
  letAddTextStyle: {
    paddingHorizontal: 20,
    fontSize: 24,
    fontWeight: '600',
    color: '#bab6b6',
    lineHeight: 50,
  },
  addHeight: {
    height: 200,
    alignSelf: 'center',
    lineHeight: 40,
    fontWeight: '300',
    color: '#b4adad',
  },
  addShadow: {
    elevation: 5,
    height: 50,
    width: 50,
    borderRadius: 50,
    alignSelf: 'center',
    backgroundColor: '#fff',
  },
  add: {
    textAlign: 'center',
    fontSize: 38,
    fontWeight: '200',
    color: '#a6a0a0',
  },
  uploadImageStyle: {
    height: 200,
    width: 200,
    borderWidth: 1,
    borderColor: 'green',
    borderRadius: 100,
    alignSelf: 'center',
  },
  textStyle: {
    alignSelf: 'center',
    lineHeight: 40,
    fontSize: 16,
    color: '#ebe4e4',
  },
  cameraAndGalleryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 50,
  },
  galleryAndCameraStyle: {
    fontSize: 18,
    color: 'black',
  },
  buttonWrapper: { alignItems: 'center' },
  uploadButton: {
    backgroundColor: '#000',
    paddingVertical: 15,
    marginTop: 50,
    marginHorizontal: 20,
    alignItems: 'center',
  },
  uploadButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '400',
  },
});
