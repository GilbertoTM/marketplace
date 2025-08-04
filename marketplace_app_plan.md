# LocalMarket - Marketplace de Proximidad
## Descripción del Proyecto

**LocalMarket** es una aplicación móvil de marketplace que conecta compradores y vendedores dentro de la misma zona geográfica, facilitando la compraventa de artículos nuevos y de segunda mano a través de encuentros presenciales en puntos intermedios seguros.

## 🔧 Stack Tecnológico

### Frontend Móvil
- **React Native con Expo Go**: Framework principal para desarrollo multiplataforma
- **Expo Location**: Para servicios de geolocalización
- **Expo ImagePicker**: Para captura y selección de imágenes
- **React Navigation**: Sistema de navegación entre pantallas
- **NativeBase/Tamagui**: Biblioteca de componentes UI
- **React Query**: Manejo de estado del servidor y cache
- **Expo Secure Store**: Almacenamiento seguro de tokens

### Backend y Servicios
- **Next.js 14**: API Routes para endpoints personalizados
- **Supabase**: Backend as a Service principal
  - **PostgreSQL**: Base de datos relacional
  - **Supabase Auth**: Sistema de autenticación
  - **Supabase Storage**: Almacenamiento de imágenes
  - **Real-time subscriptions**: Notificaciones en tiempo real
- **Vercel**: Deployment del backend Next.js

### Servicios Adicionales
- **Cloudinary/Supabase Storage**: Optimización y almacenamiento de imágenes
- **Google Maps API**: Visualización de mapas y geocodificación
- **Expo Notifications**: Push notifications
- **Sentry**: Monitoreo de errores

## 🗂️ Estructura de Base de Datos (Supabase)

### Tabla: `users`
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  full_name VARCHAR NOT NULL,
  avatar_url TEXT,
  phone VARCHAR,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true,
  rating DECIMAL(2,1) DEFAULT 0.0,
  total_reviews INTEGER DEFAULT 0,
  
  -- Información de ubicación
  current_zone_id UUID REFERENCES zones(id),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  address TEXT,
  
  -- Configuraciones
  notification_settings JSONB DEFAULT '{"new_items": true, "messages": true, "offers": true}',
  privacy_settings JSONB DEFAULT '{"show_location": true, "show_phone": false}'
);
```

### Tabla: `zones`
```sql
CREATE TABLE zones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  city VARCHAR NOT NULL,
  state VARCHAR NOT NULL,
  country VARCHAR NOT NULL,
  
  -- Coordenadas del área (polígono)
  boundary_coordinates JSONB NOT NULL,
  center_latitude DECIMAL(10, 8) NOT NULL,
  center_longitude DECIMAL(11, 8) NOT NULL,
  
  -- Metadatos
  population INTEGER,
  area_km2 DECIMAL(8, 2),
  timezone VARCHAR DEFAULT 'America/Mexico_City',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);
```

### Tabla: `categories`
```sql
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  description TEXT,
  icon_name VARCHAR, -- Para iconos de la UI
  parent_id UUID REFERENCES categories(id), -- Para subcategorías
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Tabla: `items`
```sql
CREATE TABLE items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES categories(id),
  zone_id UUID NOT NULL REFERENCES zones(id),
  
  -- Información básica
  title VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'MXN',
  condition VARCHAR(20) NOT NULL CHECK (condition IN ('new', 'like_new', 'good', 'fair', 'poor')),
  
  -- Imágenes y multimedia
  images JSONB NOT NULL DEFAULT '[]', -- Array de URLs de imágenes
  main_image_url TEXT,
  
  -- Estado y disponibilidad
  status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'pending', 'sold', 'removed')),
  is_negotiable BOOLEAN DEFAULT true,
  quantity INTEGER DEFAULT 1,
  
  -- Ubicación específica
  pickup_latitude DECIMAL(10, 8),
  pickup_longitude DECIMAL(11, 8),
  pickup_address TEXT,
  preferred_meeting_points JSONB DEFAULT '[]',
  
  -- Metadatos
  views_count INTEGER DEFAULT 0,
  favorites_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE,
  
  -- Tags para búsqueda
  tags JSONB DEFAULT '[]',
  brand VARCHAR(50),
  model VARCHAR(50)
);
```

### Tabla: `item_images`
```sql
CREATE TABLE item_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  thumbnail_url TEXT,
  alt_text VARCHAR(255),
  sort_order INTEGER DEFAULT 0,
  file_size INTEGER,
  width INTEGER,
  height INTEGER,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Tabla: `favorites`
```sql
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(user_id, item_id)
);
```

### Tabla: `conversations`
```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  buyer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  seller_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'archived', 'blocked')),
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(item_id, buyer_id, seller_id)
);
```

### Tabla: `messages`
```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  content TEXT NOT NULL,
  message_type VARCHAR(20) DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'offer', 'system')),
  
  -- Para ofertas de precio
  offer_amount DECIMAL(10, 2),
  offer_status VARCHAR(20) CHECK (offer_status IN ('pending', 'accepted', 'rejected', 'expired')),
  
  -- Metadatos
  is_read BOOLEAN DEFAULT false,
  sent_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  edited_at TIMESTAMP WITH TIME ZONE,
  
  -- Para imágenes en mensajes
  image_url TEXT,
  thumbnail_url TEXT
);
```

### Tabla: `meetings`
```sql
CREATE TABLE meetings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  item_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  buyer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  seller_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Detalles del encuentro
  proposed_datetime TIMESTAMP WITH TIME ZONE NOT NULL,
  confirmed_datetime TIMESTAMP WITH TIME ZONE,
  meeting_latitude DECIMAL(10, 8) NOT NULL,
  meeting_longitude DECIMAL(11, 8) NOT NULL,
  meeting_address TEXT NOT NULL,
  location_name VARCHAR(100), -- ej: "Parque Central", "Plaza Comercial"
  
  -- Estado del encuentro
  status VARCHAR(20) DEFAULT 'proposed' CHECK (status IN ('proposed', 'confirmed', 'completed', 'cancelled', 'no_show')),
  final_price DECIMAL(10, 2),
  
  -- Confirmaciones
  buyer_confirmed BOOLEAN DEFAULT false,
  seller_confirmed BOOLEAN DEFAULT false,
  buyer_attended BOOLEAN,
  seller_attended BOOLEAN,
  
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Tabla: `reviews`
```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_id UUID NOT NULL REFERENCES meetings(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reviewed_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  review_type VARCHAR(20) NOT NULL CHECK (review_type IN ('as_buyer', 'as_seller')),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(meeting_id, reviewer_id)
);
```

### Tabla: `reports`
```sql
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reported_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  reported_item_id UUID REFERENCES items(id) ON DELETE CASCADE,
  
  reason VARCHAR(50) NOT NULL CHECK (reason IN ('spam', 'inappropriate_content', 'fake_item', 'harassment', 'safety_concern', 'other')),
  description TEXT NOT NULL,
  evidence_urls JSONB DEFAULT '[]', -- Screenshots, etc.
  
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved', 'dismissed')),
  admin_notes TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE
);
```

### Tabla: `notifications`
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  type VARCHAR(30) NOT NULL CHECK (type IN ('new_message', 'offer_received', 'offer_accepted', 'meeting_proposed', 'meeting_confirmed', 'item_sold', 'new_item_in_zone')),
  title VARCHAR(100) NOT NULL,
  body TEXT NOT NULL,
  
  -- Referencias opcionales
  item_id UUID REFERENCES items(id) ON DELETE CASCADE,
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  meeting_id UUID REFERENCES meetings(id) ON DELETE CASCADE,
  
  is_read BOOLEAN DEFAULT false,
  is_pushed BOOLEAN DEFAULT false, -- Si se envió push notification
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🚀 Funcionalidades Principales

### 1. Autenticación y Perfil de Usuario
- **Registro/Login**: Email, Google, Apple Sign-In
- **Perfil completo**: Foto, nombre, teléfono, ubicación
- **Sistema de calificaciones**: Rating basado en transacciones
- **Configuraciones de privacidad**: Control de información visible
- **Historial de actividad**: Items vendidos/comprados

### 2. Gestión de Ubicación y Zonas
- **Detección automática de ubicación**: GPS integrado
- **Selección manual de zona**: Lista de zonas disponibles
- **Cambio temporal de zona**: Para usuarios en viaje
- **Mapa de zona actual**: Visualización de área de cobertura
- **Zonas favoritas**: Guardado de ubicaciones frecuentes

### 3. Publicación de Artículos
- **Formulario intuitivo**: Título, descripción, precio, categoría
- **Galería de fotos**: Hasta 8 imágenes por artículo
- **Estados de conservación**: Nuevo, semi-nuevo, usado, etc.
- **Precios negociables**: Opción para permitir ofertas
- **Categorización avanzada**: Categorías y subcategorías
- **Tags y filtros**: Marca, modelo, características especiales
- **Fecha de expiración**: Auto-eliminación de listings antiguos

### 4. Búsqueda y Descubrimiento
- **Feed personalizado**: Items de la zona actual del usuario
- **Filtros avanzados**: Precio, categoría, condición, distancia
- **Búsqueda por texto**: Títulos, descripciones, tags
- **Ordenamiento**: Más reciente, precio, distancia, popularidad
- **Recomendaciones**: Basadas en búsquedas previas
- **Alertas de búsqueda**: Notificaciones de nuevos items que coincidan

### 5. Sistema de Mensajería
- **Chat en tiempo real**: Comunicación directa buyer-seller
- **Ofertas integradas**: Propuestas de precio dentro del chat
- **Intercambio de imágenes**: Fotos adicionales del producto
- **Historial completo**: Todas las conversaciones guardadas
- **Estados de lectura**: Confirmación de mensajes leídos
- **Bloqueo de usuarios**: Control de spam y usuarios problemáticos

### 6. Coordinación de Encuentros
- **Propuesta de encuentro**: Fecha, hora, lugar específico
- **Lugares sugeridos**: Puntos seguros y públicos en la zona
- **Mapa integrado**: Visualización del punto de encuentro
- **Confirmaciones mutuas**: Ambas partes deben confirmar
- **Recordatorios**: Notificaciones antes del encuentro
- **Check-in de encuentro**: Confirmación de asistencia
- **Rescheduling**: Cambio de fecha/hora si es necesario

### 7. Sistema de Favoritos y Listas
- **Artículos favoritos**: Guardado para revisión posterior
- **Listas personalizadas**: Organización por categorías
- **Alertas de favoritos**: Notificación de cambios de precio
- **Compartir favoritos**: Envío a otros usuarios
- **Sincronización**: Backup en la nube

### 8. Calificaciones y Reseñas
- **Sistema de 5 estrellas**: Calificación post-encuentro
- **Reseñas detalladas**: Comentarios sobre la experiencia
- **Reputación del usuario**: Historial público de calificaciones
- **Filtrado por reputación**: Búsqueda solo de usuarios confiables
- **Reportes de problemas**: Sistema de moderación integrado

### 9. Notificaciones Push
- **Nuevos mensajes**: Alertas instantáneas
- **Ofertas recibidas**: Notificación de propuestas de precio
- **Recordatorios de encuentro**: Alertas antes de meetings
- **Nuevos items en zona**: Productos de interés en el área
- **Configuración granular**: Control total de tipos de notificación

### 10. Seguridad y Moderación
- **Verificación de usuarios**: Email y teléfono verificados
- **Reportes de contenido**: Sistema de moderación comunitaria
- **Lugares seguros sugeridos**: Puntos de encuentro verificados
- **Detección de spam**: Filtros automáticos
- **Bloqueo de usuarios**: Control de interacciones no deseadas
- **Historial de transacciones**: Auditoría completa

## 📱 Estructura de Pantallas

### Stack de Navegación Principal
```
├── AuthStack (No autenticado)
│   ├── WelcomeScreen
│   ├── LoginScreen
│   ├── RegisterScreen
│   └── ForgotPasswordScreen
│
└── MainStack (Autenticado)
    ├── TabNavigator
    │   ├── HomeTab
    │   │   ├── HomeScreen (Feed de items)
    │   │   ├── ItemDetailScreen
    │   │   ├── SearchScreen
    │   │   └── FilterScreen
    │   │
    │   ├── SellTab
    │   │   ├── CreateItemScreen
    │   │   ├── EditItemScreen
    │   │   ├── MyItemsScreen
    │   │   └── ItemStatsScreen
    │   │
    │   ├── MessagesTab
    │   │   ├── ConversationsScreen
    │   │   ├── ChatScreen
    │   │   └── MeetingDetailScreen
    │   │
    │   ├── FavoritesTab
    │   │   ├── FavoritesScreen
    │   │   └── WishlistScreen
    │   │
    │   └── ProfileTab
    │       ├── ProfileScreen
    │       ├── EditProfileScreen
    │       ├── SettingsScreen
    │       ├── ReviewsScreen
    │       ├── LocationSettingsScreen
    │       └── HelpScreen
    │
    └── ModalStack
        ├── ImageViewerModal
        ├── LocationPickerModal
        ├── ReportModal
        └── ReviewModal
```

## 🔐 Configuración de Seguridad (Supabase)

### Row Level Security (RLS) Policies

```sql
-- Users pueden ver solo sus propios datos sensibles
CREATE POLICY "Users can view own profile" ON users
FOR SELECT USING (auth.uid() = id);

-- Items visibles según zona del usuario
CREATE POLICY "Items visible in user zone" ON items
FOR SELECT USING (
  zone_id IN (
    SELECT current_zone_id FROM users WHERE id = auth.uid()
  )
);

-- Solo el owner puede modificar sus items
CREATE POLICY "Users can modify own items" ON items
FOR ALL USING (seller_id = auth.uid());

-- Mensajes visibles solo para participantes
CREATE POLICY "Messages visible to conversation participants" ON messages
FOR SELECT USING (
  conversation_id IN (
    SELECT id FROM conversations 
    WHERE buyer_id = auth.uid() OR seller_id = auth.uid()
  )
);
```

## 🛠️ Arquitectura del Proyecto

### Estructura de Carpetas (React Native)
```
src/
├── components/
│   ├── common/          # Componentes reutilizables
│   ├── forms/           # Formularios específicos
│   ├── items/           # Componentes de artículos
│   └── ui/              # Componentes de interfaz base
├── screens/
│   ├── auth/
│   ├── home/
│   ├── sell/
│   ├── messages/
│   ├── favorites/
│   └── profile/
├── navigation/
├── services/
│   ├── api/             # Llamadas a Supabase
│   ├── auth/            # Gestión de autenticación
│   ├── location/        # Servicios de geolocalización
│   └── notifications/   # Push notifications
├── hooks/               # Custom hooks
├── utils/
├── constants/
├── types/               # TypeScript definitions
└── store/               # Estado global (Zustand/Redux)
```

## 🚀 Plan de Desarrollo por Fases

### Fase 1: MVP (4-6 semanas)
- [ ] Configuración inicial del proyecto
- [ ] Autenticación básica
- [ ] CRUD de artículos
- [ ] Sistema de zonas básico
- [ ] Chat simple
- [ ] Publicación en stores

### Fase 2: Funcionalidades Core (4-5 semanas)
- [ ] Sistema de encuentros
- [ ] Notificaciones push
- [ ] Favoritos y listas
- [ ] Búsqueda avanzada
- [ ] Perfiles de usuario mejorados

### Fase 3: Optimización y Seguridad (3-4 semanas)
- [ ] Sistema de calificaciones
- [ ] Moderación y reportes
- [ ] Optimización de performance
- [ ] Testing completo
- [ ] Analíticas

### Fase 4: Funcionalidades Avanzadas (4-6 semanas)
- [ ] Recomendaciones personalizadas
- [ ] Integración con redes sociales
- [ ] Sistema de promociones
- [ ] Dashboard de vendedores
- [ ] API pública

## 💰 Consideraciones de Monetización

### Modelo de Ingresos
1. **Comisión por transacción**: 3-5% del valor de venta
2. **Listings premium**: Destacar artículos por fee
3. **Subscripción vendedor pro**: Funcionalidades avanzadas
4. **Publicidad local**: Anuncios de negocios de la zona
5. **Servicios adicionales**: Verificación de identidad, seguros

### Métricas Clave (KPIs)
- **DAU/MAU**: Usuarios activos diarios/mensuales
- **Retention Rate**: Retención a 1, 7, 30 días
- **Conversion Rate**: % de chats que resultan en venta
- **Average Order Value**: Valor promedio de transacciones
- **Time to Sale**: Tiempo promedio para vender un item
- **Geographic Penetration**: Cobertura por zonas

## 🔄 Integraciones y APIs Externas

### Servicios Requeridos
- **Google Maps Platform**: Geocoding, Places, Maps
- **Cloudinary**: Optimización de imágenes
- **OneSignal**: Push notifications alternativo
- **Sentry**: Error tracking y performance
- **Mixpanel/Analytics**: Seguimiento de eventos
- **Stripe**: Procesamiento de pagos (futuro)

## 📋 Checklist de Lanzamiento

### Pre-lanzamiento
- [ ] Testing en dispositivos reales
- [ ] Configuración de stores (Apple, Google)
- [ ] Políticas de privacidad y términos
- [ ] Sistema de moderación activo
- [ ] Backup y recuperación configurados
- [ ] Monitoreo y alertas activos

### Post-lanzamiento
- [ ] Onboarding de primeros usuarios
- [ ] Feedback collection system
- [ ] Customer support setup
- [ ] Marketing inicial
- [ ] Métricas y analytics en funcionamiento
- [ ] Plan de iteración basado en feedback

---

## 🎯 Objetivos del Proyecto

**Visión**: Convertirse en la plataforma líder de comercio local, facilitando transacciones seguras y convenientes entre vecinos de la misma zona.

**Misión**: Crear una comunidad de comercio local que promueva la economía circular, reduzca costos de envío y fomente relaciones de confianza entre usuarios cercanos geográficamente.

**Valores Clave**:
- **Seguridad**: Encuentros en lugares públicos y sistema de reputación
- **Conveniencia**: Transacciones rápidas sin complicaciones de envío
- **Comunidad**: Construcción de confianza entre vecinos
- **Sostenibilidad**: Promoción de la reutilización y economía circular