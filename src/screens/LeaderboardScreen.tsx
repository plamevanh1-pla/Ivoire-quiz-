 import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS } from '../theme/colors';
import { supabase } from '../config/supabase';

export default function LeaderboardScreen() {
  const [joueurs, setJoueurs] = useState<any[]>([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    chargerClassement();
  }, []);

  const chargerClassement = async () => {
    setChargement(true);
    const { data, error } = await supabase
      .from('iq_scores_publics')
      .select('*')
      .order('points_totaux', { ascending: false })
      .limit(30);

    if (!error && data) {
      setJoueurs(data);
    }
    setChargement(false);
  };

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
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
          ListEmptyComponent={
            <Text style={styles.vide}>Aucun joueur enregistré pour le moment. Sois le premier à jouer !</Text>
          }
          renderItem={({ item, index }) => (
            <View style={styles.row}>
              <View style={[styles.rang, { backgroundColor: index < 3 ? COLORS.orange : COLORS.vert }]}>
                <Text style={styles.rangTexte}>{index === 0 ? '👑' : index + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.pseudo}>{item.pseudo}</Text>
                <Text style={styles.parties}>{item.parties_jouees} partie(s) jouée(s)</Text>
              </View>
              <Text style={styles.points}>{item.points_totaux} pts</Text>
            </View>
          )}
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
  rang: { width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  rangTexte: { color: COLORS.blanc, fontWeight: 'bold' },
  pseudo: { fontSize: 16, fontWeight: 'bold', color: COLORS.texte },
  parties: { fontSize: 12, color: COLORS.gris },
  points: { fontSize: 16, fontWeight: 'bold', color: COLORS.orange },
});
