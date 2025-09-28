import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export const FriendsScreen: React.FC = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View style={styles.friendsScreenContainer}>
          <Text>My Friends Screen</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  friendsScreenContainer: {
    flex: 1,
    justifyContent: 'center',
  },
});
