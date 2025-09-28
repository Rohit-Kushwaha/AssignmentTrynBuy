import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
  Image,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { ImageComponent } from '../../../component/image_component';
import { AppImages } from '../../../utils/images';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../redux/store';
import { fetchSKUsRequest } from '../../../redux/items/wardrobe_slice';
import { SKUItem } from '../../../redux/items/response/wardrobe_response';

const { width } = Dimensions.get('window');

const rightMenu = [
  { id: '1', name: 'Dresses', image: AppImages.dressImage },
  { id: '2', name: 'Makeup', image: AppImages.dressImage },
  { id: '3', name: 'Goggles', image: AppImages.glassesImage },
  { id: '4', name: 'Shoes', image: AppImages.sneakersImage },
  { id: '5', name: 'Location', image: AppImages.dressImage },
];

export const MyWardRobeScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchSKUsRequest());
  }, [dispatch]);

  // const wardrobeState = useSelector((state: RootState) => state.wardrobe);
  // console.log('Wardrobe state:', wardrobeState);

  const { skuList, loading } = useSelector(
    (state: RootState) => state.wardrobe,
  );
  console.log(skuList);
  console.log('skuList');
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const safeSkuList = skuList || [];

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const slideAnim = useRef(new Animated.Value(width)).current; // panel offscreen

  const openPanel = (menu: string) => {
    setActiveMenu(menu);

    // Change header to back button
    navigation.setOptions({
      headerTitle: '',
      headerLeft: () => (
        <TouchableOpacity
          onPress={closePanel}
          style={{ marginLeft: 16, padding: 8 }}
        >
          <Text style={{ fontSize: 18 }}>←</Text>
        </TouchableOpacity>
      ),
    });

    Animated.timing(slideAnim, {
      toValue: width * 0.35,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const closePanel = () => {
    Animated.timing(slideAnim, {
      toValue: width,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setActiveMenu(null));

    // Restore default header
    navigation.setOptions({
      headerTitle: 'MyWardrobe',
      headerLeft: undefined,
    });
  };

  const handleItemClick = (sku: SKUItem) => {
    ToastAndroid.show(`SKUID: ${sku.SKUID}`, ToastAndroid.SHORT);
  };

  const renderItem = ({ item }: { item: SKUItem }) => (
    <TouchableOpacity style={styles.card} onPress={() => handleItemClick(item)}>
      <Image
        source={{
          uri: `https://demo03.tryndbuy.com/images/Th${item.SKUID}.jpg`,
        }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.cardText}>{item.SKUID}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Background images */}
      <ImageComponent
        source={AppImages.modelImage}
        style={styles.modelImage}
        resizeMode="contain"
      />
      <ImageComponent
        source={AppImages.backBackImage}
        style={styles.modelBackImage}
        resizeMode="cover"
      />

      {/* Right menu */}
      <View style={styles.addBackground}>
        <View style={styles.rightMenu}>
          {rightMenu.map(item => (
            <View key={item.id} style={styles.menuWrapper}>
              <TouchableOpacity
                style={styles.menuButton}
                onPress={() => openPanel(item.name)}
                activeOpacity={0.8}
              >
                <ImageComponent
                  source={item.image}
                  style={styles.menuIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
              <View style={styles.textBackground}>
                <Text style={styles.menuText}>{item.name}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Overlay + Sliding category panel */}
      {activeMenu && (
        <TouchableWithoutFeedback onPress={closePanel}>
          <View style={styles.overlay}>
            <Animated.View style={[styles.categoryPanel, { left: slideAnim }]}>
              <View style={styles.panelHeader}>
                <Text style={styles.panelTitle}>{activeMenu}</Text>
                <TouchableOpacity
                  onPress={closePanel}
                  style={styles.closeButton}
                >
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
              </View>

              {loading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color="#007BFF" />
                </View>
              ) : (
                <FlatList
                  data={safeSkuList}
                  renderItem={renderItem}
                  keyExtractor={item => item.SKUID}
                  numColumns={2}
                  contentContainerStyle={styles.grid}
                  columnWrapperStyle={{ justifyContent: 'space-between' }}
                  showsVerticalScrollIndicator={false}
                />
              )}
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    zIndex: 8,
  },
  categoryPanel: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: width * 0.65,
    backgroundColor: 'white',
    padding: 16,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    zIndex: 10,
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  panelTitle: { fontSize: 20, fontWeight: '700', color: '#333' },
  closeButton: { padding: 8, borderRadius: 20, backgroundColor: '#f0f0f0' },
  closeText: { fontSize: 16, fontWeight: '600', color: '#333' },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '80%',
  },
  grid: { paddingBottom: 20 },
  card: { width: '48%', marginBottom: 20, alignItems: 'center' },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cardText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  addBackground: {
    position: 'absolute',
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    width: '25%',
    height: '100%',
    zIndex: 3,
  },
  rightMenu: { position: 'absolute', top: 60, right: 10, zIndex: 1 },
  menuButton: {
    backgroundColor: 'white',
    borderRadius: 50,
    padding: 12,
    elevation: 3,
  },
  menuIcon: { width: 40, height: 40 },
  textBackground: {
    marginTop: 10,
    backgroundColor: '#b2b2b2',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  menuText: { fontSize: 14, fontWeight: '600', color: '#fff' },
  menuWrapper: { alignItems: 'center', marginBottom: 20 },
  modelImage: {
    marginTop: '15%',
    position: 'absolute',
    width: '100%',
    height: '90%',
    right: 80,
    zIndex: 2,
  },
  modelBackImage: {
    paddingTop: 20,
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
});
