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
import { MessageCircle, Clock, CheckCheck } from 'lucide-react-native';

const SAMPLE_CONVERSATIONS = [
  {
    id: '1',
    buyerName: 'Carlos Ruiz',
    buyerAvatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    itemTitle: 'iPhone 13 Pro Max',
    itemImage: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=100',
    lastMessage: '¿Está disponible para verse mañana?',
    lastMessageTime: '14:30',
    isRead: false,
    isOwner: true,
  },
  {
    id: '2',
    sellerName: 'Ana Martínez',
    sellerAvatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
    itemTitle: 'MacBook Air M2',
    itemImage: 'https://images.pexels.com/photos/18105/pexels-photo-18105.jpeg?auto=compress&cs=tinysrgb&w=100',
    lastMessage: 'Perfecto, nos vemos en el centro comercial',
    lastMessageTime: 'Ayer',
    isRead: true,
    isOwner: false,
  },
  {
    id: '3',
    buyerName: 'María González',
    buyerAvatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    itemTitle: 'Bicicleta de Montaña',
    itemImage: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=100',
    lastMessage: 'Hola, ¿aceptas $8,000?',
    lastMessageTime: '2 días',
    isRead: true,
    isOwner: true,
  },
];

export default function MessagesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const styles = createStyles(isDark);

  const renderConversation = (conversation: any) => (
    <TouchableOpacity key={conversation.id} style={styles.conversationCard}>
      <View style={styles.conversationHeader}>
        <Image
          source={{ uri: conversation.buyerAvatar || conversation.sellerAvatar }}
          style={styles.userAvatar}
        />
        <View style={styles.conversationInfo}>
          <View style={styles.conversationTitleRow}>
            <Text style={styles.userName}>
              {conversation.buyerName || conversation.sellerName}
            </Text>
            <Text style={styles.timeText}>{conversation.lastMessageTime}</Text>
          </View>
          <Text style={styles.itemTitle} numberOfLines={1}>
            {conversation.itemTitle}
          </Text>
          <Text
            style={[
              styles.lastMessage,
              !conversation.isRead && styles.unreadMessage,
            ]}
            numberOfLines={2}
          >
            {conversation.lastMessage}
          </Text>
        </View>
        <Image source={{ uri: conversation.itemImage }} style={styles.itemThumbnail} />
      </View>
      
      <View style={styles.conversationFooter}>
        <View style={styles.statusIndicator}>
          {conversation.isOwner ? (
            <View style={styles.sellerBadge}>
              <Text style={styles.sellerBadgeText}>Vendiendo</Text>
            </View>
          ) : (
            <View style={styles.buyerBadge}>
              <Text style={styles.buyerBadgeText}>Comprando</Text>
            </View>
          )}
        </View>
        
        {!conversation.isRead && <View style={styles.unreadDot} />}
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
        <Text style={styles.headerTitle}>Mensajes</Text>
        <Text style={styles.headerSubtitle}>Conversaciones con compradores y vendedores</Text>
      </View>

      {/* Conversations List */}
      <ScrollView style={styles.conversationsList} showsVerticalScrollIndicator={false}>
        {SAMPLE_CONVERSATIONS.length > 0 ? (
          SAMPLE_CONVERSATIONS.map(renderConversation)
        ) : (
          <View style={styles.emptyState}>
            <MessageCircle size={64} color={isDark ? '#4ADE80' : '#22C55E'} />
            <Text style={styles.emptyStateTitle}>No hay mensajes</Text>
            <Text style={styles.emptyStateSubtitle}>
              Tus conversaciones aparecerán aquí cuando alguien se interese en tus productos o contactes a un vendedor
            </Text>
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
    conversationsList: {
      flex: 1,
      padding: 20,
    },
    conversationCard: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    conversationHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    userAvatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      marginRight: 12,
    },
    conversationInfo: {
      flex: 1,
      marginRight: 12,
    },
    conversationTitleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 4,
    },
    userName: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#F1F5F9' : '#1E293B',
    },
    timeText: {
      fontSize: 12,
      color: isDark ? '#64748B' : '#6B7280',
    },
    itemTitle: {
      fontSize: 14,
      color: isDark ? '#4ADE80' : '#22C55E',
      fontWeight: '600',
      marginBottom: 4,
    },
    lastMessage: {
      fontSize: 14,
      color: isDark ? '#94A3B8' : '#64748B',
      lineHeight: 20,
    },
    unreadMessage: {
      color: isDark ? '#F1F5F9' : '#1E293B',
      fontWeight: '600',
    },
    itemThumbnail: {
      width: 48,
      height: 48,
      borderRadius: 8,
    },
    conversationFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 12,
    },
    statusIndicator: {
      flexDirection: 'row',
    },
    sellerBadge: {
      backgroundColor: isDark ? '#059669' : '#D1FAE5',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    sellerBadgeText: {
      fontSize: 12,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#047857',
    },
    buyerBadge: {
      backgroundColor: isDark ? '#1D4ED8' : '#DBEAFE',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    buyerBadgeText: {
      fontSize: 12,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#1E40AF',
    },
    unreadDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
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
    },
  });