 import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { useTheme } from '../theme/ThemeContext';
import { CATEGORIES } from '../data/questionsCI';

export default function HomeScreen({ navigation }: any) {
  const { theme } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.fond }]}>
      {/* Bandeau Drapeau Côte d'Ivoire */}
      <View style={styles.drapeau}>
        <View style={{ flex: 1, backgroundColor: COLORS.orange }} />
        <View style={{ flex: 1, backgroundColor: COLORS.blanc }} />
        <View style={{ flex: 1, backgroundColor: COLORS.vert }} />
      </View>

      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.titre}>Bienvenue sur Ivoire-quiz 🇨🇮</Text>
        <Text style={styles.sousTitre}>Testez vos connaissances sur la Côte d'Ivoire</Text>
      </View>

      {/* Boutons d'action principaux */}
      <View style={styles.actionsBox}>
        <TouchableOpacity
          style={styles.btnCommencer}
          onPress={() => navigation.navigate('Quiz', { categorie: 'Toutes' })}
        >
          <Text style={styles.btnCommencerTexte}>▶ Commencer le quiz rapide</Text>
        </TouchableOpacity>

        <View style={styles.rowBtns}>
          <TouchableOpacity
            style={[styles.btnSecondaire, { borderColor: COLORS.orange, backgroundColor: theme.carte }]}
            onPress={() => navigation.navigate('Leaderboard')}
          >
            <Text style={[styles.btnSecTexte, { color: COLORS.orange }]}>🏆 Classement</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btnSecondaire, { borderColor: COLORS.vert, backgroundColor: theme.carte }]}
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={[styles.btnSecTexte, { color: COLORS.vert }]}>👤 Mon Profil</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.btnParams, { borderColor: theme.bordure, backgroundColor: theme.carte }]}
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={[styles.btnSecTexte, { color: theme.texte }]}>
            ⚙️ Paramètres, Mode Sombre & Confidentialité
          </Text>
        </TouchableOpacity>
      </View>

      {/* Liste des 10 catégories */}
      <Text style={[styles.sectionTitre, { color: theme.texte }]}>Choisir une catégorie</Text>
      {CATEGORIES.map((cat, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.catCard, { backgroundColor: theme.carte }]}
          onPress={() => navigation.navigate('Quiz', { categorie: cat })}
        >
          <Text style={styles.catNumero}>{index + 1}</Text>
          <Text style={[styles.catNom, { color: theme.texte }]}>{cat}</Text>
          <Text style={styles.catFleche}>→</Text>
        </TouchableOpacity>
      ))}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  drapeau: { flexDirection: 'row', height: 8 },
  header: { backgroundColor: COLORS.orange, padding: 24, alignItems: 'center' },
  titre: { fontSize: 24, fontWeight: 'bold', color: COLORS.blanc, marginBottom: 6 },
  sousTitre: { fontSize: 14, color: COLORS.blanc, opacity: 0.95 },
  actionsBox: { padding: 16 },
  btnCommencer: {
    backgroundColor: COLORS.vert,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  btnCommencerTexte: { color: COLORS.blanc, fontSize: 17, fontWeight: 'bold' },
  rowBtns: { flexDirection: 'row', gap: 10 },
  btnSecondaire: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
  },
  btnParams: {
    marginTop: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  btnSecTexte: { fontWeight: 'bold', fontSize: 14 },
  sectionTitre: { fontSize: 17, fontWeight: 'bold', marginHorizontal: 16, marginBottom: 10 },
  catCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: COLORS.orange,
  },
  catNumero: { fontWeight: 'bold', color: COLORS.vert, marginRight: 12, fontSize: 15 },
  catNom: { flex: 1, fontSize: 15, fontWeight: '600' },
  catFleche: { fontSize: 18, color: COLORS.orange, fontWeight: 'bold' },
});

 
