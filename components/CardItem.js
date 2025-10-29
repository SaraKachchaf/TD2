import React, { useState } from 'react'; 
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'; 
import { Linking, Share } from 'react-native';
export default function CardItem({ title, description, image, url }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const handlePress = () => {
    if (url) {
      Linking.openURL(url);
    }
  };

  const handleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  const handleShare = async () => {
    if (url) {
      try {
        await Share.share({
          message: url,
          url: url,
          title: title
        });
      } catch (error) {
        // Optionnel: gestion d'erreur
      }
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={url ? 0.7 : 1}>
      <Image source={{ uri: image }} style={styles.cover} />
      <View style={styles.body}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={styles.title}>{title}</Text>
          <TouchableOpacity onPress={handleFavorite} style={styles.starBtn}>
            <Text style={{ fontSize: 22, color: isFavorite ? '#FFD700' : '#CCC' }}>
              ★
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.desc}>{description}</Text>
        {url && (
          <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
            <Text style={styles.shareText}>Partager le lien</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({ 
  card: { 
    width: '100%', 
    backgroundColor: '#fff', 
    borderRadius: 12, 
    overflow: 'hidden', 
    marginBottom: 16, 
    elevation: 3, // ombre Android 
  }, 
  cover: { width: '100%', height: 150 }, 
  body: { padding: 12 }, 
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 }, 
  desc: { color: '#555' },
  shareBtn: {
    marginTop: 10,
    backgroundColor: '#4caf50',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  shareText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  starBtn: {
    marginLeft: 8,
    padding: 4,
  },
}); 