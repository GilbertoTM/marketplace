import React, { useState } from 'react';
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
import { Heart, MapPin, Star, Grid2x2 as Grid, List } from 'lucide-react-native';

const SAMPLE_FAVORITES = [
  {
    id: '1',
    title: 'Sony PlayStation 5',
    price: 12500,
    condition: 'like_new',
    location: 'Zona Centro',
    distance: '0.5 km',
    image: 'https://images.pexels.com/photos/4219861/pexels-photo-4219861.jpeg?auto=compress&cs=tinysrgb&w=300',
    seller: 'Roberto Silva',
    rating: 4.9,
    timeAgo: 'Hace 3 horas',
    savedDate: 'Guardado ayer',
  },
  {
    id: '2',
    title: 'Cámara Canon EOS R6',
    price: 35000,
    condition: 'good',
    location: 'Zona Norte',
    distance: '1.8 km',
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=300',
    seller: 'Diana López',
    rating: 5.0,
    timeAgo: 'Hace 1 día',
    savedDate: 'Guardado hace 3 días',
  },
];

export default function FavoritesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const styles = createStyles(isDark);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState('all');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const conditionLabels = {
    new: 'Nuevo',
    like_new: 'Semi-nuevo',
    good: 'Buen Estado',
    fair: 'Estado Regular',
    poor: 'Para Reparar',
  };

  const renderFavoriteCard = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.favoriteCard,
        viewMode === 'list' && styles.favoriteCardList,
      ]}
    >
      <View style={styles.favoriteHeader}>
        <Image
          source={{ uri: item.image }}
          style={[
            styles.favoriteImage,
            viewMode === 'list' && styles.favoriteImageList,
          ]}
        />
        <TouchableOpacity style={styles.heartButton}>
          <Heart size={20} color="#EF4444" fill="#EF4444" />
        </TouchableOpacity>
      </View>
      
      <View style={[styles.favoriteInfo, viewMode === 'list' && styles.favoriteInfoList]}>
        <Text style={styles.favoriteTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.favoritePrice}>{formatPrice(item.price)}</Text>
        <Text style={styles.favoriteCondition}>
          {conditionLabels[item.condition as keyof typeof conditionLabels]}
        </Text>
        
        <View style={styles.favoriteFooter}>
          <View style={styles.locationInfo}>
            <MapPin size={14} color={isDark ? '#64748B' : '#6B7280'} />
            <Text style={styles.locationText}>{item.distance}</Text>
          </View>
          
          <View style={styles.sellerInfo}>
            <Star size={14} color="#FCD34D" fill="#FCD34D" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        
        <Text style={styles.savedDate}>{item.savedDate}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#0F172A' : '#FFFFFF'}
      />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Favoritos</Text>
          <View style={styles.viewModeButtons}>
            <TouchableOpacity
              style={[
                styles.viewModeButton,
                viewMode === 'grid' && styles.viewModeButtonActive,
              ]}
              onPress={() => setViewMode('grid')}
            >
              <Grid size={18} color={viewMode === 'grid' ? (isDark ? '#0F172A' : '#FFFFFF') : (isDark ? '#94A3B8' : '#64748B')} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.viewModeButton,
                viewMode === 'list' && styles.viewModeButtonActive,
              ]}
              onPress={() => setViewMode('list')}
            >
              <List size={18} color={viewMode === 'list' ? (isDark ? '#0F172A' : '#FFFFFF') : (isDark ? '#94A3B8' : '#64748B')} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsContainer}>
          {['all', 'available', 'sold', 'price_drops'].map((tab) => {
            const tabLabels = {
              all: 'Todos',
              available: 'Disponibles',
              sold: 'Vendidos',
              price_drops: 'Precio Rebajado',
            };
            
            return (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.filterTab,
                  activeTab === tab && styles.filterTabActive,
                ]}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    activeTab === tab && styles.filterTabTextActive,
                  ]}
                >
                  {tabLabels[tab as keyof typeof tabLabels]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Favorites List */}
      <ScrollView style={styles.favoritesList} showsVerticalScrollIndicator={false}>
        {SAMPLE_FAVORITES.length > 0 ? (
          <View style={[styles.favoritesGrid, viewMode === 'list' && styles.favoritesGridList]}>
            {SAMPLE_FAVORITES.map(renderFavoriteCard)}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Heart size={64} color={isDark ? '#4ADE80' : '#22C55E'} />
            <Text style={styles.emptyStateTitle}>Sin favoritos aún</Text>
            <Text style={styles.emptyStateSubtitle}>
              Agrega productos a favoritos tocando el corazón y aparecerán aquí para que puedas encontrarlos fácilmente
            </Text>
            <TouchableOpacity style={styles.exploreButton}>
              <Text style={styles.exploreButtonText}>Explorar Productos</Text>
            </TouchableOpacity>
          </View>
        )}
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
    header: {
      padding: 20,
      backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#1E293B' : '#E2E8F0',
    },
    headerTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: '700',
      color: isDark ? '#F1F5F9' : '#1E293B',
    },
    viewModeButtons: {
      flexDirection: 'row',
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      borderRadius: 8,
      padding: 2,
    },
    viewModeButton: {
      padding: 8,
      borderRadius: 6,
    },
    viewModeButtonActive: {
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
    },
    tabsContainer: {
      flexDirection: 'row',
    },
    filterTab: {
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      marginRight: 12,
    },
    filterTabActive: {
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
    },
    filterTabText: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#94A3B8' : '#64748B',
    },
    filterTabTextActive: {
      color: isDark ? '#0F172A' : '#FFFFFF',
    },
    favoritesList: {
      flex: 1,
      padding: 20,
    },
    favoritesGrid: {
      gap: 16,
    },
    favoritesGridList: {
      gap: 12,
    },
    favoriteCard: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      borderRadius: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.1,
      shadowRadius: 8,
      elevation: 4,
      overflow: 'hidden',
    },
    favoriteCardList: {
      flexDirection: 'row',
    },
    favoriteHeader: {
      position: 'relative',
    },
    favoriteImage: {
      width: '100%',
      height: 180,
      resizeMode: 'cover',
    },
    favoriteImageList: {
      width: 100,
      height: 100,
    },
    heartButton: {
      position: 'absolute',
      top: 12,
      right: 12,
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderRadius: 20,
      padding: 8,
    },
    favoriteInfo: {
      padding: 16,
    },
    favoriteInfoList: {
      flex: 1,
      padding: 12,
    },
    favoriteTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginBottom: 8,
    },
    favoritePrice: {
      fontSize: 18,
      fontWeight: '700',
      color: isDark ? '#4ADE80' : '#22C55E',
      marginBottom: 4,
    },
    favoriteCondition: {
      fontSize: 14,
      color: isDark ? '#94A3B8' : '#64748B',
      marginBottom: 12,
    },
    favoriteFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    locationInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    locationText: {
      fontSize: 14,
      color: isDark ? '#64748B' : '#6B7280',
      marginLeft: 4,
    },
    sellerInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    ratingText: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginLeft: 4,
    },
    savedDate: {
      fontSize: 12,
      color: isDark ? '#64748B' : '#6B7280',
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 100,
    },
    emptyStateTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginTop: 16,
      marginBottom: 8,
    },
    emptyStateSubtitle: {
      fontSize: 16,
      color: isDark ? '#94A3B8' : '#64748B',
      textAlign: 'center',
      lineHeight: 24,
      paddingHorizontal: 40,
      marginBottom: 24,
    },
    exploreButton: {
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 24,
    },
    exploreButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#0F172A' : '#FFFFFF',
    },
  });