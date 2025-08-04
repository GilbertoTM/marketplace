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
  Alert,
} from 'react-native';
import { Camera, Image as ImageIcon, MapPin, DollarSign, Tag } from 'lucide-react-native';

const CATEGORIES = [
  'Electrónicos',
  'Deportes y Fitness',
  'Hogar y Jardín',
  'Moda y Accesorios',
  'Vehículos',
  'Libros y Medios',
  'Juguetes y Juegos',
  'Instrumentos Musicales',
];

const CONDITIONS = [
  { value: 'new', label: 'Nuevo' },
  { value: 'like_new', label: 'Semi-nuevo' },
  { value: 'good', label: 'Buen Estado' },
  { value: 'fair', label: 'Estado Regular' },
  { value: 'poor', label: 'Para Reparar' },
];

export default function SellScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const styles = createStyles(isDark);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    condition: '',
    isNegotiable: true,
  });

  const [images, setImages] = useState<string[]>([]);

  const handleImagePicker = () => {
    Alert.alert(
      'Agregar Foto',
      'Selecciona una opción',
      [
        { text: 'Cámara', onPress: () => console.log('Open camera') },
        { text: 'Galería', onPress: () => console.log('Open gallery') },
        { text: 'Cancelar', style: 'cancel' },
      ]
    );
  };

  const handlePublish = () => {
    if (!formData.title || !formData.description || !formData.price || !formData.category || !formData.condition) {
      Alert.alert('Error', 'Por favor completa todos los campos obligatorios');
      return;
    }
    
    Alert.alert('¡Éxito!', 'Tu artículo ha sido publicado correctamente');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#0F172A' : '#FFFFFF'}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Vender Artículo</Text>
          <Text style={styles.headerSubtitle}>Publica tu producto y conecta con compradores cerca de ti</Text>
        </View>

        {/* Photos Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fotos *</Text>
          <Text style={styles.sectionSubtitle}>La primera foto será la principal (máximo 8 fotos)</Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photosContainer}>
            <TouchableOpacity style={styles.addPhotoButton} onPress={handleImagePicker}>
              <Camera size={32} color={isDark ? '#4ADE80' : '#22C55E'} />
              <Text style={styles.addPhotoText}>Agregar Foto</Text>
            </TouchableOpacity>
            
            {images.map((image, index) => (
              <Image key={index} source={{ uri: image }} style={styles.photoThumbnail} />
            ))}
          </ScrollView>
        </View>

        {/* Basic Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información Básica</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Título *</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Ej: iPhone 13 Pro Max 128GB"
              placeholderTextColor={isDark ? '#64748B' : '#94A3B8'}
              value={formData.title}
              onChangeText={(text) => setFormData({ ...formData, title: text })}
              maxLength={100}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Descripción *</Text>
            <TextInput
              style={[styles.textInput, styles.textArea]}
              placeholder="Describe tu producto, estado, características especiales..."
              placeholderTextColor={isDark ? '#64748B' : '#94A3B8'}
              value={formData.description}
              onChangeText={(text) => setFormData({ ...formData, description: text })}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.inputLabel}>Precio *</Text>
              <View style={styles.priceInputContainer}>
                <DollarSign size={20} color={isDark ? '#4ADE80' : '#22C55E'} />
                <TextInput
                  style={styles.priceInput}
                  placeholder="0"
                  placeholderTextColor={isDark ? '#64748B' : '#94A3B8'}
                  value={formData.price}
                  onChangeText={(text) => setFormData({ ...formData, price: text })}
                  keyboardType="numeric"
                />
                <Text style={styles.currencyText}>MXN</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.negotiableButton, formData.isNegotiable && styles.negotiableButtonActive]}
              onPress={() => setFormData({ ...formData, isNegotiable: !formData.isNegotiable })}
            >
              <Text style={[styles.negotiableText, formData.isNegotiable && styles.negotiableTextActive]}>
                Negociable
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Category & Condition */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categoría y Estado</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Categoría *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.chipsContainer}>
                {CATEGORIES.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.chip,
                      formData.category === category && styles.chipActive,
                    ]}
                    onPress={() => setFormData({ ...formData, category })}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        formData.category === category && styles.chipTextActive,
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Estado del Producto *</Text>
            <View style={styles.conditionsContainer}>
              {CONDITIONS.map((condition) => (
                <TouchableOpacity
                  key={condition.value}
                  style={[
                    styles.conditionButton,
                    formData.condition === condition.value && styles.conditionButtonActive,
                  ]}
                  onPress={() => setFormData({ ...formData, condition: condition.value })}
                >
                  <Text
                    style={[
                      styles.conditionText,
                      formData.condition === condition.value && styles.conditionTextActive,
                    ]}
                  >
                    {condition.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Location */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ubicación</Text>
          <TouchableOpacity style={styles.locationSelector}>
            <MapPin size={20} color={isDark ? '#4ADE80' : '#22C55E'} />
            <View style={styles.locationInfo}>
              <Text style={styles.locationMainText}>Zona Centro</Text>
              <Text style={styles.locationSubText}>Seleccionar punto de encuentro preferido</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Publish Button */}
        <View style={styles.publishSection}>
          <TouchableOpacity style={styles.publishButton} onPress={handlePublish}>
            <Text style={styles.publishButtonText}>Publicar Artículo</Text>
          </TouchableOpacity>
          
          <Text style={styles.publishNote}>
            Tu artículo será visible para compradores en tu zona actual
          </Text>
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
    header: {
      padding: 20,
      backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#1E293B' : '#E2E8F0',
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: '700',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginBottom: 4,
    },
    headerSubtitle: {
      fontSize: 16,
      color: isDark ? '#94A3B8' : '#64748B',
    },
    section: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      margin: 20,
      marginVertical: 10,
      padding: 20,
      borderRadius: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginBottom: 4,
    },
    sectionSubtitle: {
      fontSize: 14,
      color: isDark ? '#94A3B8' : '#64748B',
      marginBottom: 16,
    },
    photosContainer: {
      flexDirection: 'row',
    },
    addPhotoButton: {
      width: 120,
      height: 120,
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
      borderWidth: 2,
      borderColor: isDark ? '#4ADE80' : '#22C55E',
      borderStyle: 'dashed',
    },
    addPhotoText: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#4ADE80' : '#22C55E',
      marginTop: 8,
      textAlign: 'center',
    },
    photoThumbnail: {
      width: 120,
      height: 120,
      borderRadius: 12,
      marginRight: 12,
    },
    inputGroup: {
      marginBottom: 20,
    },
    inputLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
      marginBottom: 8,
    },
    textInput: {
      backgroundColor: isDark ? '#334155' : '#F8FAFC',
      borderRadius: 12,
      padding: 16,
      fontSize: 16,
      color: isDark ? '#F1F5F9' : '#1E293B',
      borderWidth: 1,
      borderColor: isDark ? '#475569' : '#E2E8F0',
    },
    textArea: {
      height: 100,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-end',
    },
    priceInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#334155' : '#F8FAFC',
      borderRadius: 12,
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: isDark ? '#475569' : '#E2E8F0',
    },
    priceInput: {
      flex: 1,
      padding: 16,
      fontSize: 16,
      color: isDark ? '#F1F5F9' : '#1E293B',
    },
    currencyText: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#94A3B8' : '#64748B',
    },
    negotiableButton: {
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      paddingHorizontal: 16,
      paddingVertical: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isDark ? '#475569' : '#E2E8F0',
      marginLeft: 8,
    },
    negotiableButtonActive: {
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
      borderColor: isDark ? '#4ADE80' : '#22C55E',
    },
    negotiableText: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#94A3B8' : '#64748B',
    },
    negotiableTextActive: {
      color: isDark ? '#0F172A' : '#FFFFFF',
    },
    chipsContainer: {
      flexDirection: 'row',
      gap: 8,
    },
    chip: {
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: isDark ? '#475569' : '#E2E8F0',
    },
    chipActive: {
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
      borderColor: isDark ? '#4ADE80' : '#22C55E',
    },
    chipText: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#94A3B8' : '#64748B',
    },
    chipTextActive: {
      color: isDark ? '#0F172A' : '#FFFFFF',
    },
    conditionsContainer: {
      gap: 8,
    },
    conditionButton: {
      backgroundColor: isDark ? '#334155' : '#F8FAFC',
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isDark ? '#475569' : '#E2E8F0',
    },
    conditionButtonActive: {
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
      borderColor: isDark ? '#4ADE80' : '#22C55E',
    },
    conditionText: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#94A3B8' : '#64748B',
      textAlign: 'center',
    },
    conditionTextActive: {
      color: isDark ? '#0F172A' : '#FFFFFF',
    },
    locationSelector: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#334155' : '#F8FAFC',
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isDark ? '#475569' : '#E2E8F0',
    },
    locationInfo: {
      marginLeft: 12,
      flex: 1,
    },
    locationMainText: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
    },
    locationSubText: {
      fontSize: 14,
      color: isDark ? '#94A3B8' : '#64748B',
      marginTop: 2,
    },
    publishSection: {
      padding: 20,
      paddingBottom: 40,
    },
    publishButton: {
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
      padding: 18,
      borderRadius: 16,
      alignItems: 'center',
      shadowColor: isDark ? '#4ADE80' : '#22C55E',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    publishButtonText: {
      fontSize: 18,
      fontWeight: '700',
      color: isDark ? '#0F172A' : '#FFFFFF',
    },
    publishNote: {
      fontSize: 14,
      color: isDark ? '#94A3B8' : '#64748B',
      textAlign: 'center',
      marginTop: 12,
    },
  });