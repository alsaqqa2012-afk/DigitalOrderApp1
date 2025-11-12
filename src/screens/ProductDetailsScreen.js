import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  FONT_SIZES,
  SHADOWS,
} from '../constants/colors';

const {width} = Dimensions.get('window');

export default function ProductDetailsScreen({route, navigation}) {
  const {product} = route.params || {
    product: {
      id: '1',
      name: 'تصميم موقع إلكتروني',
      price: 550,
      originalPrice: null,
      discount: 0,
      image:
        'https://via.placeholder.com/400x300/2563EB/FFFFFF?text=Web+Design',
      description:
        'نقدم لك خدمة تصميم مواقع إلكترونية احترافية تلبي تطلعاتك وتطلعات عملائك. سواء كنت فردًا أو شركة، لدينا الحل الأمثل لتعزيز تواجدك على الإنترنت.',
      category: 'تطوير ويب',
      rating: 4.5,
      reviews: 12,
    },
  };

  const [isFavorite, setIsFavorite] = useState(false);
  const [quantity, setQuantity] = useState(1);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image source={{uri: product.image}} style={styles.productImage} />
          {product.discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-{product.discount}%</Text>
            </View>
          )}
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => setIsFavorite(!isFavorite)}>
            <Icon
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={isFavorite ? COLORS.error : COLORS.white}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareButton}>
            <Icon name="share-social-outline" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          {/* Category */}
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{product.category}</Text>
          </View>

          {/* Name */}
          <Text style={styles.productName}>{product.name}</Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            <Text style={styles.reviewsText}>({product.reviews} تقييم)</Text>
            <View style={styles.starsContainer}>
              {[1, 2, 3, 4, 5].map(star => (
                <Icon
                  key={star}
                  name={star <= product.rating ? 'star' : 'star-outline'}
                  size={16}
                  color={COLORS.accent}
                />
              ))}
            </View>
          </View>

          {/* Price */}
          <View style={styles.priceContainer}>
            <View style={styles.priceRow}>
              {product.originalPrice && (
                <Text style={styles.originalPrice}>
                  {product.originalPrice} ر.س
                </Text>
              )}
              <Text style={styles.price}>{product.price} ر.س</Text>
            </View>
            {product.discount > 0 && (
              <Text style={styles.savingsText}>
                وفر {product.originalPrice - product.price} ر.س
              </Text>
            )}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionTitle}>الوصف</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Features */}
          <Text style={styles.sectionTitle}>المميزات</Text>
          <View style={styles.featureItem}>
            <Icon name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.featureText}>جودة عالية</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.featureText}>دعم فني متواصل</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.featureText}>ضمان الاسترجاع</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.addToCartButton}>
          <Icon
            name="cart-outline"
            size={20}
            color={COLORS.white}
            style={styles.cartIcon}
          />
          <Text style={styles.addToCartText}>إضافة إلى السلة</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyNowButton}>
          <Text style={styles.buyNowText}>شراء الآن</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  imageContainer: {
    position: 'relative',
  },
  productImage: {
    width: width,
    height: width * 0.75,
    resizeMode: 'cover',
  },
  discountBadge: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
  },
  discountText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
  },
  favoriteButton: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    backgroundColor: 'rgba(0,0,0,0.3)',
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButton: {
    position: 'absolute',
    top: SPACING.md + 52,
    left: SPACING.md,
    backgroundColor: 'rgba(0,0,0,0.3)',
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    marginTop: -SPACING.lg,
    padding: SPACING.lg,
  },
  categoryBadge: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
  },
  categoryText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  productName: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    justifyContent: 'flex-end',
  },
  starsContainer: {
    flexDirection: 'row',
    marginLeft: SPACING.sm,
  },
  reviewsText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    marginRight: SPACING.sm,
  },
  priceContainer: {
    marginBottom: SPACING.lg,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: SPACING.xs,
  },
  price: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  originalPrice: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.gray,
    textDecorationLine: 'line-through',
    marginLeft: SPACING.md,
  },
  savingsText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.success,
    fontWeight: '600',
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 24,
    textAlign: 'right',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    justifyContent: 'flex-end',
  },
  featureText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOWS.lg,
  },
  addToCartButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.sm,
  },
  cartIcon: {
    marginLeft: SPACING.xs,
  },
  addToCartText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
  },
  buyNowButton: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  buyNowText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
  },
});
