import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  useColorScheme,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Settings, Star, Package, Heart, MapPin, Shield, CircleHelp as HelpCircle, Bell, Moon, Sun, ChevronRight } from 'lucide-react-native';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const styles = createStyles(isDark);

  const profileStats = [
    { label: 'Productos Vendidos', value: '23', icon: Package },
    { label: 'Calificación', value: '4.8', icon: Star },
    { label: 'Reseñas', value: '45', icon: Heart },
  ];

  const menuItems = [
    { title: 'Mis Productos', subtitle: 'Ver artículos publicados', icon: Package },
    { title: 'Configuración de Ubicación', subtitle: 'Zonas y preferencias', icon: MapPin },
    { title: 'Notificaciones', subtitle: 'Gestionar alertas', icon: Bell },
    { title: 'Seguridad y Privacidad', subtitle: 'Control de datos', icon: Shield },
    { title: 'Ayuda y Soporte', subtitle: 'Preguntas frecuentes', icon: HelpCircle },
    { title: 'Configuración', subtitle: 'Preferencias de la app', icon: Settings },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#0F172A' : '#FFFFFF'}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.profileInfo}>
            <Image
              source={{
                uri: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
              }}
              style={styles.profileImage}
            />
            <View style={styles.profileDetails}>
              <Text style={styles.profileName}>Juan Pérez</Text>
              <Text style={styles.profileEmail}>juan.perez@email.com</Text>
              <View style={styles.locationBadge}>
                <MapPin size={14} color={isDark ? '#4ADE80' : '#22C55E'} />
                <Text style={styles.locationBadgeText}>Zona Centro</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Editar</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            {profileStats.map((stat, index) => (
              <View key={stat.label} style={styles.statItem}>
                <stat.icon size={24} color={isDark ? '#4ADE80' : '#22C55E'} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Theme Toggle */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.themeToggle}>
            <View style={styles.themeToggleLeft}>
              {isDark ? (
                <Moon size={24} color="#4ADE80" />
              ) : (
                <Sun size={24} color="#22C55E" />
              )}
              <Text style={styles.themeToggleText}>
                {isDark ? 'Modo Oscuro' : 'Modo Claro'}
              </Text>
            </View>
            <View style={[styles.toggleSwitch, isDark && styles.toggleSwitchActive]}>
              <View style={[styles.toggleThumb, isDark && styles.toggleThumbActive]} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={item.title} style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIconContainer}>
                  <item.icon size={20} color={isDark ? '#4ADE80' : '#22C55E'} />
                </View>
                <View style={styles.menuItemInfo}>
                  <Text style={styles.menuItemTitle}>{item.title}</Text>
                  <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <ChevronRight size={20} color={isDark ? '#64748B' : '#94A3B8'} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Version Info */}
        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>LocalMarket v1.0.0</Text>
          <Text style={styles.versionSubtext}>Marketplace de Proximidad</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
    },
    scrollView: {
      flex: 1,
    },
    profileHeader: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      margin: 20,
      borderRadius: 16,
      padding: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    profileInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
    },
    profileImage: {
      width: 72,
      height: 72,
      borderRadius: 36,
      marginRight: 16,
    },
    profileDetails: {
      flex: 1,
    },
    profileName: {
      fontSize: 20,
      fontWeight: '700',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginBottom: 4,
    },
    profileEmail: {
      fontSize: 14,
      color: isDark ? '#94A3B8' : '#64748B',
      marginBottom: 8,
    },
    locationBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      alignSelf: 'flex-start',
    },
    locationBadgeText: {
      fontSize: 12,
      fontWeight: '600',
      color: isDark ? '#4ADE80' : '#22C55E',
      marginLeft: 4,
    },
    editButton: {
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
    },
    editButtonText: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#0F172A' : '#FFFFFF',
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingTop: 20,
      borderTopWidth: 1,
      borderTopColor: isDark ? '#334155' : '#E2E8F0',
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: 20,
      fontWeight: '700',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginTop: 8,
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: isDark ? '#94A3B8' : '#64748B',
      textAlign: 'center',
    },
    section: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      margin: 20,
      marginVertical: 10,
      borderRadius: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    themeToggle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
    },
    themeToggleLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    themeToggleText: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginLeft: 12,
    },
    toggleSwitch: {
      width: 44,
      height: 24,
      backgroundColor: isDark ? '#334155' : '#E2E8F0',
      borderRadius: 12,
      padding: 2,
      justifyContent: 'center',
    },
    toggleSwitchActive: {
      backgroundColor: '#4ADE80',
    },
    toggleThumb: {
      width: 20,
      height: 20,
      backgroundColor: '#FFFFFF',
      borderRadius: 10,
      alignSelf: 'flex-start',
    },
    toggleThumbActive: {
      alignSelf: 'flex-end',
    },
    menuItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#334155' : '#F1F5F9',
    },
    menuItemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    menuIconContainer: {
      width: 40,
      height: 40,
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    menuItemInfo: {
      flex: 1,
    },
    menuItemTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginBottom: 2,
    },
    menuItemSubtitle: {
      fontSize: 14,
      color: isDark ? '#94A3B8' : '#64748B',
    },
    versionInfo: {
      alignItems: 'center',
      padding: 20,
      paddingBottom: 40,
    },
    versionText: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#64748B' : '#94A3B8',
    },
    versionSubtext: {
      fontSize: 12,
      color: isDark ? '#475569' : '#CBD5E1',
      marginTop: 4,
    },
  });