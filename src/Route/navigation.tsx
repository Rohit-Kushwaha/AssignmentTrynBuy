import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList, RootTabParamList } from './route';
import { SplashScreen } from '../screens/Splash/screen/splash_screen';
import { IntroductionScreen } from '../screens/Introduction/screen/introduction_screen';
import { FaceUploadScreen } from '../screens/FaceUpload/screen/face_upload_screen';
import { CaptureImageScreen } from '../screens/Capture/screen/capture_image';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MyWardRobeScreen } from '../screens/MyWardrobe/screen/my_wardrobe';
import { MyProfileScreen } from '../screens/MyProfile/screen/my_profile';
import { FriendsScreen } from '../screens/Friends/screen/friends_screen';
import { AppImages } from '../utils/images';
import { ImageComponent } from '../component/image_component';
import { StyleSheet } from 'react-native';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

const getTabBarIcon = (routeName: string) => () => {
  let icon;

  switch (routeName) {
    case 'My Wardrobe':
      icon = AppImages.wardRobeImage;
      break;
    case 'MyProfile':
      icon = AppImages.profileImage;
      break;
    case 'Friends':
      icon = AppImages.friendsImage;
      break;
    default:
      icon = AppImages.wardRobeImage;
  }

  return (
    <ImageComponent source={icon} style={styles.iconStyle} resizeMode="cover" />
  );
};

const styles = StyleSheet.create({
  iconStyle: {
    width: 30,
    height: 30,
  },
});
export const MyTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarLabelStyle: {
          fontSize: 14,
          lineHeight: 30,
          color: '#000',
        },
        headerShown: true,
        tabBarIcon: getTabBarIcon(route.name),
        tabBarActiveTintColor: '#007BFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="MyWardrobe" component={MyWardRobeScreen} />
      <Tab.Screen name="MyProfile" component={MyProfileScreen} />
      <Tab.Screen name="Friends" component={FriendsScreen} />
    </Tab.Navigator>
  );
};

export const MainNavigation: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        header: () => null,
        headerShown: false,
        headerShadowVisible: false,
      }}
      initialRouteName="SplashScreen"
    >
      {/* Main app with bottom tabs */}
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="IntroductionScreen" component={IntroductionScreen} />
      <Stack.Screen name="FaceUploadScreen" component={FaceUploadScreen} />
      <Stack.Screen name="CaptureImageScreen" component={CaptureImageScreen} />
      {/* Add bottom tabs as a screen */}
      <Stack.Screen name="HomeTabs" component={MyTabs} />
    </Stack.Navigator>
  );
};
