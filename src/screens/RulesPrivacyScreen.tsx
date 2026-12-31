import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export default function RulesPrivacyScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Section 1 : Comment fonctionne le quiz */}
      <View style={styles.card}>
        <Text style={styles.titre}>📖 Comment fonctionne Ivoire-quiz ?</Text>
        <Text style={styles.texte}>
          • <Text style={styles.gras}>Inscription & Profil :</Text> Enregistre ton pseudo dans l'onglet Profil pour apparaître dans le classement officiel.{'\n\n'}
          • <Text style={styles.gras}>8 Catégories :</Text> Choisis un thème (Histoire, Géographie, Culture, Sciences, Langues, Sport, Actualités, Patrimoine) ou lance un quiz rapide.{'\n\n'}
          • <Text style={styles.gras}>Chronomètre 20 secondes :</Text> Tu disposes de 20 secondes par question. Si le temps expire, la bonne réponse s'affiche automatiquement.{'\n\n'}
          • <Text style={styles.gras}>Calcul des points :</Text> Chaque bonne réponse rapporte <Text style={styles.gras}>10 points</Text>. Tes points s'additionnent à ton score total pour monter dans le classement des meilleurs joueurs.{'\n\n'}
          • <Text style={styles.gras}>Mode hors connexion :</Text> Tu peux jouer même sans connexion Internet grâce aux questions intégrées.
        </Text>
      </View>

      {/* Section 2 : Politique de confidentialité */}
      <View style={[styles.card, { borderLeftColor: COLORS.vert }]}>
        <Text style={[styles.titre, { color: COLORS.vert }]}>🔒 Politique de Confidentialité</Text>
        <Text style={styles.texte}>
          <Text style={styles.gras}>1. Respect de la vie privée :</Text> Ivoire-quiz est une application éducative conçue pour les élèves, étudiants et citoyens de Côte d'Ivoire. Aucune donnée sensible ou bancaire n'est demandée.{'\n\n'}
          <Text style={styles.gras}>2. Données collectées :</Text> Nous enregistrons uniquement ton pseudo choisi, ton historique de scores et les signalements d'erreurs envoyés pour améliorer les questions.{'\n\n'}
          <Text style={styles.gras}>3. Sécurité :</Text> Les données sont stockées de manière sécurisée et ne sont jamais vendues ni partagées à des tiers.{'\n\n'}
          <Text style={styles.gras}>4. Contact :</Text> Pour toute demande de suppression de compte ou correction de question, utilise le bouton de signalement dans le jeu.
        </Text>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.fond, padding: 16 },
  card: {
    backgroundColor: COLORS.blanc,
    padding: 18,
    borderRadius: 14,
    marginBottom: 16,
    borderLeftWidth: 5,
    borderLeftColor: COLORS.orange,
  },
  titre: { fontSize: 18, fontWeight: 'bold', color: COLORS.orange, marginBottom: 12 },
  texte: { fontSize: 14, color: COLORS.texte, lineHeight: 22 },
  gras: { fontWeight: 'bold' },
});
