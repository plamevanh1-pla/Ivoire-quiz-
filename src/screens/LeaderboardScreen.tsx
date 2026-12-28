import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

const TOP_JOUEURS = [
  { id: '1', pseudo: 'Aya_Abidjan', points: 980 },
  { id: '2', pseudo: 'Kouassi_CI', points: 850 },
  { id: '3', pseudo: 'Yao_Bouake', points: 790 },
  { id: '4', pseudo: 'Fatou_Korhogo', points: 720 },
  { id: '5', pseudo: 'Bamba_Man', points: 640 },
];

export default function LeaderboardScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitre}>🏆 Classement Côte d'Ivoire</Text>
        <Text style={styles.bannerSous}>Les meilleurs champions d'Ivoire-quiz</Text>
      </View>

      <FlatList
        data={TOP_JOUEURS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <View style={[styles.rang, { backgroundColor: index === 0 ? COLORS.orange : COLORS.vert }]}>
              <Text style={styles.rangTexte}>{index + 1}</Text>
            </View>
            <Text style={styles.pseudo}>{item.pseudo}</Text>
            <Text style={styles.points}>{item.points} pts</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.fond },
  banner: { backgroundColor: COLORS.vert, padding: 20, alignItems: 'center' },
  bannerTitre: { fontSize: 20, fontWeight: 'bold', color: COLORS.blanc },
  bannerSous: { fontSize: 13, color: COLORS.blanc, opacity: 0.9, marginTop: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blanc,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  rang: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  rangTexte: { color: COLORS.blanc, fontWeight: 'bold' },
  pseudo: { flex: 1, fontSize: 16, fontWeight: 'bold', color: COLORS.texte },
  points: { fontSize: 15, fontWeight: 'bold', color: COLORS.orange },
});
