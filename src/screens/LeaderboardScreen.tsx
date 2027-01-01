import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../theme/colors';
import { supabase } from '../config/supabase';

export default function LeaderboardScreen() {
  const [joueurs, setJoueurs] = useState<any[]>([]);
  const [chargement, setChargement] = useState(true);
  const [monPseudo, setMonPseudo] = useState('');

  useEffect(() => {
    chargerClassement();
  }, []);

  const chargerClassement = async () => {
    setChargement(true);
    const p = await AsyncStorage.getItem('ivoire_quiz_pseudo');
    if (p) setMonPseudo(p);

    const { data, error } = await supabase
      .from('iq_scores_publics')
      .select('id, pseudo, avatar, points_totaux, parties_jouees')
      .order('points_totaux', { ascending: false })
      .limit(30);

    if (!error && data) {
      setJoueurs(data);
    }
    setChargement(false);
  };

  const niveauDe = (points: number) =>
    points >= 500 ? '👑 Maître CI' : points >= 200 ? '🏆 Érudit' : points >= 50 ? '⭐ Apprenti' : '🌱 Débutant';

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitre}>🏆 Gagnants & Joueurs inscrits</Text>
        <Text style={styles.bannerSous}>Classement officiel en direct • Côte d'Ivoire</Text>
      </View>

      {chargement ? (
        <ActivityIndicator size="large" color={COLORS.orange} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={joueurs}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ padding: 16 }}
          ListEmptyComponent={
            <Text style={styles.vide}>Aucun joueur enregistré pour le moment. Sois le premier à jouer !</Text>
          }
          renderItem={({ item, index }) => {
            const cEstMoi = item.pseudo === monPseudo;
            return (
              <View style={[styles.row, cEstMoi && styles.rowMoi]}>
                <View style={[styles.rang, { backgroundColor: index < 3 ? COLORS.orange : COLORS.vert }]}>
                  <Text style={styles.rangTexte}>{index === 0 ? '👑' : index + 1}</Text>
                </View>

                <View style={styles.avatarCercle}>
                  <Text style={{ fontSize: 26 }}>{item.avatar || '🐘'}</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.pseudo}>
                    {item.pseudo}{cEstMoi ? ' (Toi)' : ''}
                  </Text>
                  <Text style={styles.parties}>
                    {niveauDe(item.points_totaux || 0)} • {item.parties_jouees} partie(s)
                  </Text>
                </View>

                <Text style={styles.points}>{item.points_totaux} pts</Text>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.fond },
  banner: { backgroundColor: COLORS.vert, padding: 20, alignItems: 'center' },
  bannerTitre: { fontSize: 20, fontWeight: 'bold', color: COLORS.blanc },
  bannerSous: { fontSize: 13, color: COLORS.blanc, opacity: 0.9, marginTop: 4 },
  vide: { textAlign: 'center', color: COLORS.gris, marginTop: 30, fontSize: 15 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blanc,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  rowMoi: { borderWidth: 2, borderColor: COLORS.orange, backgroundColor: '#FFF5EB' },
  rang: { width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  rangTexte: { color: COLORS.blanc, fontWeight: 'bold' },
  avatarCercle: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: '#FFF5EB', borderWidth: 2, borderColor: COLORS.orange,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  pseudo: { fontSize: 16, fontWeight: 'bold', color: COLORS.texte },
  parties: { fontSize: 12, color: COLORS.gris, marginTop: 2 },
  points: { fontSize: 16, fontWeight: 'bold', color: COLORS.orange },
});
