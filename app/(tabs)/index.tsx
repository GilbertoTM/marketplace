import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  useColorScheme,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Search, MapPin, Filter, Star } from 'lucide-react-native';

const SAMPLE_ITEMS = [
  {
    id: '1',
    title: 'iPhone 13 Pro Max',
    price: 18500,
    condition: 'like_new',
    location: 'Zona Centro',
    distance: '0.8 km',
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300',
    seller: 'María González',
    rating: 4.8,
    timeAgo: 'Hace 2 horas',
  },
  {
    id: '2',
    title: 'Bicicleta de Montaña Trek',
    price: 8500,
    condition: 'good',
    location: 'Zona Norte',
    distance: '1.2 km',
    image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=300',
    seller: 'Carlos Ruiz',
    rating: 4.9,
    timeAgo: 'Hace 4 horas',
  },
  {
    id: '3',
    title: 'MacBook Air M2',
    price: 25000,
    condition: 'new',
    location: 'Zona Sur',
    distance: '2.1 km',
    image: 'https://images.pexels.com/photos/18105/pexels-photo-18105.jpeg?auto=compress&cs=tinysrgb&w=300',
    seller: 'Ana Martínez',
    rating: 5.0,
    timeAgo: 'Hace 1 día',
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [searchQuery, setSearchQuery] = useState('');

  const styles = createStyles(isDark);

  const conditionLabels = {
    new: 'Nuevo',
    like_new: 'Semi-nuevo',
    good: 'Buen Estado',
    fair: 'Estado Regular',
    poor: 'Para Reparar',
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const renderItemCard = (item: any) => (
    <TouchableOpacity key={item.id} style={styles.itemCard}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>
        <Text style={styles.itemCondition}>
          {conditionLabels[item.condition as keyof typeof conditionLabels]}
        </Text>
        
        <View style={styles.itemFooter}>
          <View style={styles.locationInfo}>
            <MapPin size={14} color={isDark ? '#64748B' : '#6B7280'} />
            <Text style={styles.locationText}>{item.distance}</Text>
          </View>
          
          <View style={styles.sellerInfo}>
            <Star size={14} color="#FCD34D" fill="#FCD34D" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        
        <Text style={styles.timeAgo}>{item.timeAgo}</Text>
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
          <Text style={styles.headerTitle}>LocalMarket</Text>
          <TouchableOpacity style={styles.locationButton}>
            <MapPin size={20} color={isDark ? '#4ADE80' : '#22C55E'} />
            <Text style={styles.locationText}>Zona Centro</Text>
          </TouchableOpacity>
        </View>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color={isDark ? '#64748B' : '#6B7280'} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar productos..."
            placeholderTextColor={isDark ? '#64748B' : '#6B7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterButton}>
            <Filter size={20} color={isDark ? '#4ADE80' : '#22C55E'} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
        {['Todos', 'Electrónicos', 'Deportes', 'Hogar', 'Moda', 'Vehículos'].map((category, index) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              index === 0 && styles.categoryChipActive,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                index === 0 && styles.categoryTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Items Grid */}
      <ScrollView style={styles.itemsContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.itemsGrid}>
          {SAMPLE_ITEMS.map(renderItemCard)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
    },
    header: {
      paddingHorizontal: 20,
      paddingTop: 10,
      paddingBottom: 16,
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
      color: isDark ? '#4ADE80' : '#22C55E',
    },
    locationButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#1E293B' : '#F1F5F9',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#1E293B' : '#F8FAFC',
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginLeft: 12,
    },
    filterButton: {
      padding: 4,
    },
    categoriesContainer: {
      paddingHorizontal: 20,
      paddingVertical: 7,
      height: 50,
      flexGrow: 0,
    },
    categoryChip: {
      backgroundColor: isDark ? '#1E293B' : '#F1F5F9',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
      marginRight: 8,
      alignSelf: 'flex-start',
    },
    categoryChipActive: {
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
    },
    categoryText: {
      fontSize: 13,
      fontWeight: '500',
      color: isDark ? '#94A3B8' : '#64748B',
    },
    categoryTextActive: {
      color: isDark ? '#0F172A' : '#FFFFFF',
    },
    itemsContainer: {
      flex: 1,
      paddingHorizontal: 20,
    },
    itemsGrid: {
      gap: 16,
      paddingBottom: 100,
    },
    itemCard: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      borderRadius: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: isDark ? 0.3 : 0.1,
      shadowRadius: 8,
      elevation: 4,
      overflow: 'hidden',
    },
    itemImage: {
      width: '100%',
      height: 200,
      resizeMode: 'cover',
    },
    itemInfo: {
      padding: 16,
    },
    itemTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginBottom: 8,
    },
    itemPrice: {
      fontSize: 20,
      fontWeight: '700',
      color: isDark ? '#4ADE80' : '#22C55E',
      marginBottom: 4,
    },
    itemCondition: {
      fontSize: 14,
      color: isDark ? '#94A3B8' : '#64748B',
      marginBottom: 12,
    },
    itemFooter: {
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
    timeAgo: {
      fontSize: 12,
      color: isDark ? '#64748B' : '#6B7280',
    },
  });