import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  FONT_SIZES,
  SHADOWS,
} from '../constants/colors';

export default function CategoriesScreen({navigation}) {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // بيانات تجريبية
    setCategories([
      {
        id: '1',
        name: 'تطوير ويب',
        icon: 'code-slash',
        color: COLORS.primary,
        count: 5,
      },
      {
        id: '2',
        name: 'إشتراكات',
        icon: 'card',
        color: COLORS.secondary,
        count: 12,
      },
      {
        id: '3',
        name: 'سوشيال ميديا',
        icon: 'share-social',
        color: COLORS.accent,
        count: 8,
      },
      {
        id: '4',
        name: 'كُتب إلكترونية',
        icon: 'book',
        color: COLORS.info,
        count: 3,
      },
    ]);

    setProducts([
      {
        id: '1',
        name: 'تصميم موقع إلكتروني',
        price: 550,
        image:
          'https://via.placeholder.com/150x150/2563EB/FFFFFF?text=Web+Design',
        category: 'تطوير ويب',
      },
      {
        id: '2',
        name: 'مشاهدات تيك توك',
        price: 10,
        image:
          'https://via.placeholder.com/150x150/10B981/FFFFFF?text=TikTok',
        category: 'سوشيال ميديا',
      },
      {
        id: '3',
        name: 'كتاب إشراقتكِ للعناية بالبشرة',
        price: 40,
        originalPrice: 55,
        image: 'https://via.placeholder.com/150x150/F59E0B/FFFFFF?text=Book',
        category: 'كُتب إلكترونية',
        discount: 27,
      },
    ]);
  }, []);

  const renderCategoryItem = ({item}) => (
    <TouchableOpacity style={styles.categoryItem}>
      <View style={[styles.categoryIcon, {backgroundColor: item.color}]}>
        <Icon name={item.icon} size={28} color={COLORS.white} />
      </View>
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categoryCount}>{item.count} منتج</Text>
      </View>
      <Icon name="chevron-back" size={20} color={COLORS.gray} />
    </TouchableOpacity>
  );

  const renderProductItem = ({item}) => (
    <TouchableOpacity
      style={styles.productItem}
      onPress={() => navigation.navigate('ProductDetails', {product: item})}>
      <Image source={{uri: item.image}} style={styles.productImage} />
      {item.discount && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>-{item.discount}%</Text>
        </View>
      )}
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.productCategory}>{item.category}</Text>
        <View style={styles.priceContainer}>
          {item.originalPrice && (
            <Text style={styles.originalPrice}>{item.originalPrice} ر.س</Text>
          )}
          <Text style={styles.productPrice}>{item.price} ر.س</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>التصنيفات</Text>
      </View>

      {/* Categories List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>جميع التصنيفات</Text>
        <FlatList
          data={categories}
          renderItem={renderCategoryItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Products Grid */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>جميع المنتجات</Text>
        <FlatList
          data={products}
          renderItem={renderProductItem}
          keyExtractor={item => item.id}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.productRow}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
  },
  section: {
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  categoryInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  categoryName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  categoryCount: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
  },
  productRow: {
    justifyContent: 'space-between',
  },
  productItem: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  productImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  discountBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  discountText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
  },
  productInfo: {
    padding: SPACING.md,
  },
  productName: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
    textAlign: 'right',
  },
  productCategory: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray,
    marginBottom: SPACING.sm,
    textAlign: 'right',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  productPrice: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  originalPrice: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray,
    textDecorationLine: 'line-through',
    marginLeft: SPACING.xs,
  },
});
