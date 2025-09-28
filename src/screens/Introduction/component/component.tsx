import {
  GestureResponderEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppStrings } from '../../../utils/strings';
import { AppImages } from '../../../utils/images';
import { ImageComponent } from '../../../component/image_component';

interface TextBoxWithButtonProps {
  onPress: (event: GestureResponderEvent) => void;
}

export const TextBoxWithButton: React.FC<TextBoxWithButtonProps> = ({
  onPress,
}) => {
  return (
    <View style={styles.textBox}>
      <Text style={styles.textStyle}>{AppStrings.textBoxText}</Text>
      <TouchableOpacity onPress={onPress}>
        <ImageComponent
          source={AppImages.arrowImage}
          style={styles.arrow}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  textBox: {
    borderColor: 'black',
    borderWidth: 1,
    height: 200,
    width: '100%',
  },
  textStyle: {
    padding: 10,
    lineHeight: 40,
    fontSize: 22,
  },
  arrow: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    height: 50,
    width: 100,
  },
});
