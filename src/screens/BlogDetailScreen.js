import React from 'react';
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

export default function BlogDetailScreen({route}) {
  const {post} = route.params || {
    post: {
      id: '1',
      title: 'مزايا زيادة مشاهدات مقاطع الفيديو على تيك توك',
      image:
        'https://via.placeholder.com/400x300/2563EB/FFFFFF?text=TikTok+Views',
      date: 'منذ يومين',
      category: 'سوشيال ميديا',
      content:
        'تعتبر منصة تيك توك واحدة من أسرع منصات التواصل الاجتماعي نموًا في العالم، حيث يستخدمها الملايين يوميًا لمشاركة مقاطع الفيديو القصيرة والتفاعل مع المحتوى المتنوع.\n\nزيادة مشاهدات مقاطع الفيديو على تيك توك تعني وصول محتواك إلى جمهور أوسع، مما يزيد من فرص النجاح والانتشار. إليك بعض المزايا الرئيسية:\n\n1. زيادة الوعي بالعلامة التجارية\n2. تحسين التفاعل مع الجمهور\n3. فرص أكبر للتعاون التجاري\n4. نمو سريع في عدد المتابعين\n5. تحقيق الدخل من المحتوى',
    },
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Post Image */}
        <Image source={{uri: post.image}} style={styles.postImage} />

        {/* Post Content */}
        <View style={styles.contentContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.date}>{post.date}</Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{post.category}</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>{post.title}</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Content */}
          <Text style={styles.content}>{post.content}</Text>

          {/* Share Section */}
          <View style={styles.shareSection}>
            <Text style={styles.shareTitle}>شارك المقالة</Text>
            <View style={styles.shareButtons}>
              <TouchableOpacity style={styles.shareButton}>
                <Icon name="logo-facebook" size={24} color={COLORS.white} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.shareButton, {backgroundColor: '#1DA1F2'}]}>
                <Icon name="logo-twitter" size={24} color={COLORS.white} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.shareButton, {backgroundColor: '#25D366'}]}>
                <Icon name="logo-whatsapp" size={24} color={COLORS.white} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.shareButton, {backgroundColor: COLORS.gray}]}>
                <Icon name="link-outline" size={24} color={COLORS.white} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  postImage: {
    width: width,
    height: width * 0.6,
    resizeMode: 'cover',
  },
  contentContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    marginTop: -SPACING.lg,
    padding: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  categoryBadge: {
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
  },
  categoryText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  date: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.lg,
    textAlign: 'right',
    lineHeight: 36,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  content: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 28,
    textAlign: 'right',
    marginBottom: SPACING.xl,
  },
  shareSection: {
    marginTop: SPACING.xl,
    paddingTop: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  shareTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  shareButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  shareButton: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: '#3b5998',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: SPACING.sm,
    ...SHADOWS.md,
  },
});
