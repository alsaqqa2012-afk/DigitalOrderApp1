import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  FONT_SIZES,
  SHADOWS,
} from '../constants/colors';

export default function BlogScreen({navigation}) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // بيانات تجريبية
    setPosts([
      {
        id: '1',
        title: 'مزايا زيادة مشاهدات مقاطع الفيديو على تيك توك',
        excerpt:
          'تعرف على الفوائد الكبيرة لزيادة مشاهدات مقاطع الفيديو الخاصة بك على منصة تيك توك...',
        image:
          'https://via.placeholder.com/400x200/2563EB/FFFFFF?text=TikTok+Views',
        date: 'منذ يومين',
        category: 'سوشيال ميديا',
      },
      {
        id: '2',
        title: 'أهمية تصميم موقع إلكتروني احترافي لعملك',
        excerpt:
          'في عصر التحول الرقمي، أصبح وجود موقع إلكتروني احترافي ضرورة لا غنى عنها...',
        image:
          'https://via.placeholder.com/400x200/10B981/FFFFFF?text=Web+Design',
        date: 'منذ 3 أيام',
        category: 'تطوير ويب',
      },
      {
        id: '3',
        title: 'كيف تختار الاشتراك المناسب لاحتياجاتك',
        excerpt:
          'دليل شامل لمساعدتك في اختيار الاشتراك الأمثل الذي يلبي احتياجاتك...',
        image:
          'https://via.placeholder.com/400x200/F59E0B/FFFFFF?text=Subscriptions',
        date: 'منذ أسبوع',
        category: 'إشتراكات',
      },
    ]);
  }, []);

  const renderPostItem = ({item}) => (
    <TouchableOpacity
      style={styles.postCard}
      onPress={() => navigation.navigate('BlogDetail', {post: item})}>
      <Image source={{uri: item.image}} style={styles.postImage} />
      <View style={styles.postContent}>
        <View style={styles.postHeader}>
          <Text style={styles.postDate}>{item.date}</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        </View>
        <Text style={styles.postTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.postExcerpt} numberOfLines={3}>
          {item.excerpt}
        </Text>
        <TouchableOpacity style={styles.readMoreButton}>
          <Text style={styles.readMoreText}>قراءة المزيد</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderPostItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContainer: {
    padding: SPACING.md,
  },
  postCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  postImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  postContent: {
    padding: SPACING.lg,
  },
  postHeader: {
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
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  postDate: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
  },
  postTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  postExcerpt: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  readMoreButton: {
    alignSelf: 'flex-end',
  },
  readMoreText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
