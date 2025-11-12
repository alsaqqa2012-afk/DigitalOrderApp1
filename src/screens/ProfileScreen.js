import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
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

export default function ProfileScreen({navigation}) {
  const menuItems = [
    {
      id: '1',
      title: 'طلباتي',
      icon: 'receipt-outline',
      color: COLORS.primary,
      onPress: () => {},
    },
    {
      id: '2',
      title: 'المفضلة',
      icon: 'heart-outline',
      color: COLORS.error,
      onPress: () => {},
    },
    {
      id: '3',
      title: 'العناوين',
      icon: 'location-outline',
      color: COLORS.secondary,
      onPress: () => {},
    },
    {
      id: '4',
      title: 'طرق الدفع',
      icon: 'card-outline',
      color: COLORS.accent,
      onPress: () => {},
    },
    {
      id: '5',
      title: 'الإشعارات',
      icon: 'notifications-outline',
      color: COLORS.info,
      onPress: () => {},
    },
    {
      id: '6',
      title: 'اللغة',
      icon: 'language-outline',
      color: COLORS.primary,
      onPress: () => {},
    },
    {
      id: '7',
      title: 'المساعدة والدعم',
      icon: 'help-circle-outline',
      color: COLORS.secondary,
      onPress: () => {},
    },
    {
      id: '8',
      title: 'سياسة الاستخدام',
      icon: 'document-text-outline',
      color: COLORS.gray,
      onPress: () => {},
    },
    {
      id: '9',
      title: 'تسجيل الخروج',
      icon: 'log-out-outline',
      color: COLORS.error,
      onPress: () => {},
    },
  ];

  const renderMenuItem = item => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuItem}
      onPress={item.onPress}>
      <View style={styles.menuItemLeft}>
        <Icon name="chevron-back" size={20} color={COLORS.gray} />
      </View>
      <Text style={styles.menuItemText}>{item.title}</Text>
      <View style={[styles.menuItemIcon, {backgroundColor: item.color + '20'}]}>
        <Icon name={item.icon} size={24} color={item.color} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>حسابي</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Image
            source={{
              uri: 'https://via.placeholder.com/100x100/2563EB/FFFFFF?text=User',
            }}
            style={styles.profileImage}
          />
          <Text style={styles.profileName}>مستخدم الطلب الرقمي</Text>
          <Text style={styles.profileEmail}>user@digitalorder.store</Text>
          <TouchableOpacity style={styles.editButton}>
            <Icon
              name="create-outline"
              size={18}
              color={COLORS.primary}
              style={styles.editIcon}
            />
            <Text style={styles.editButtonText}>تعديل الملف الشخصي</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>5</Text>
            <Text style={styles.statLabel}>الطلبات</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>المفضلة</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>التقييمات</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map(item => renderMenuItem(item))}
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>الإصدار 1.0.0</Text>
          <Text style={styles.appCopyright}>
            © 2025 الطلب الرقمي. جميع الحقوق محفوظة
          </Text>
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
  profileCard: {
    backgroundColor: COLORS.white,
    margin: SPACING.md,
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
    alignItems: 'center',
    ...SHADOWS.md,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: BORDER_RADIUS.full,
    marginBottom: SPACING.md,
  },
  profileName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  profileEmail: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    marginBottom: SPACING.lg,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  editIcon: {
    marginLeft: SPACING.xs,
  },
  editButtonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.xl,
    justifyContent: 'space-around',
    ...SHADOWS.sm,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  menuContainer: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuItemIcon: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  menuItemText: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    fontWeight: '500',
    textAlign: 'right',
  },
  menuItemLeft: {
    marginRight: SPACING.sm,
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  appVersion: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    marginBottom: SPACING.xs,
  },
  appCopyright: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray,
    textAlign: 'center',
  },
});
