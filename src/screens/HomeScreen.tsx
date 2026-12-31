import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { CATEGORIES } from '../data/questionsCI';
import RulesPrivacyScreen from './src/screens/RulesPrivacyScreen';
export default function HomeScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container}>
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
            style={[styles.btnSecondaire, { borderColor: COLORS.orange }]}
            onPress={() => navigation.navigate('Leaderboard')}
          >
               <TouchableOpacity
  style={{ marginTop: 10, alignItems: 'center' }}
  onPress={() => navigation.navigate('RulesPrivacy')}
>
  <Text style={{ color: COLORS.gris, fontSize: 13, fontWeight: 'bold' }}>
    📖 Comment jouer & Politique de confidentialité
  </Text>
</TouchableOpacity>
            
            <Text style={[styles.btnSecTexte, { color: COLORS.orange }]}>🏆 Classement</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btnSecondaire, { borderColor: COLORS.vert }]}
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={[styles.btnSecTexte, { color: COLORS.vert }]}>👤 Mon Profil</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Liste des 8 catégories */}
      <Text style={styles.sectionTitre}>Choisir une catégorie</Text>
      {CATEGORIES.map((cat, index) => (
        <TouchableOpacity
          key={index}
          style={styles.catCard}
          onPress={() => navigation.navigate('Quiz', { categorie: cat })}
        >
          <Text style={styles.catNumero}>{index + 1}</Text>
          <Text style={styles.catNom}>{cat}</Text>
          <Text style={styles.catFleche}>→</Text>
        </TouchableOpacity>
      ))}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.fond },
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
    backgroundColor: COLORS.blanc,
    padding: 12,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
  },
  btnSecTexte: { fontWeight: 'bold', fontSize: 14 },
  sectionTitre: { fontSize: 17, fontWeight: 'bold', color: COLORS.texte, marginHorizontal: 16, marginBottom: 10 },
  catCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blanc,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: COLORS.orange,
  },
  catNumero: { fontWeight: 'bold', color: COLORS.vert, marginRight: 12, fontSize: 15 },
  catNom: { flex: 1, fontSize: 15, fontWeight: '600', color: COLORS.texte },
  catFleche: { fontSize: 18, color: COLORS.orange, fontWeight: 'bold' },
});
