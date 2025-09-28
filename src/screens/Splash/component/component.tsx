import { StyleSheet, Text } from 'react-native';
import { AppStrings } from '../../../utils/strings';

export const LoadingBrandsText: React.FC = () => {
  return <Text style={styles.loadingText}>{AppStrings.loadingBrandText}</Text>;
};

const styles = StyleSheet.create({
  loadingText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
});
