import React from 'react';
import { View, Text, Switch, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export default function SettingsScreen() {
  const { theme, estSombre, basculerTheme } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.fond }]}>
      {/* 1. MODE SOMBRE / CLAIR */}
      <View style={[styles.card, { backgroundColor: theme.carte, borderColor: theme.bordure }]}>
        <Text style={[styles.titreSection, { color: theme.orange }]}>🎨 Apparence de l'application</Text>
        <View style={styles.rowSwitch}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.label, { color: theme.texte }]}>
              {estSombre ? '🌙 Mode Sombre activé' : '☀️ Mode Clair activé'}
            </Text>
            <Text style={[styles.desc, { color: theme.sousTexte }]}>
              Adapte les couleurs pour le confort des yeux de jour comme de nuit
            </Text>
          </View>
          <Switch
            value={estSombre}
            onValueChange={basculerTheme}
            trackColor={{ false: '#CBD5E1', true: theme.vert }}
            thumbColor={theme.orange}
          />
        </View>
      </View>

      {/* 2. COMMENT UTILISER IVOIRE-QUIZ */}
      <View style={[styles.card, { backgroundColor: theme.carte, borderColor: theme.bordure }]}>
        <Text style={[styles.titreSection, { color: theme.vert }]}>📖 Comment utiliser Ivoire-quiz ?</Text>
        <Text style={[styles.paragraphe, { color: theme.texte }]}>
          • <Text style={styles.gras}>1. Crée ton profil :</Text> Rends-toi dans « Mon Profil » pour enregistrer ton pseudo et apparaître dans le classement des gagnants.{'\n\n'}
          • <Text style={styles.gras}>2. Choisis ton thème :</Text> Sélectionne une des 10 catégories (Histoire, Géographie, Gastronomie, Peuples, Sciences, Sport...) ou lance un quiz rapide.{'\n\n'}
          • <Text style={styles.gras}>3. Surveille le chrono :</Text> Tu as 20 secondes par question. Écoute la sonnerie et la voix de l'IA qui explique chaque réponse.{'\n\n'}
          • <Text style={styles.gras}>4. Gagne des points :</Text> Chaque bonne réponse rapporte 10 points et fait grimper ton rang en Côte d'Ivoire.
        </Text>
      </View>

      {/* 3. POLITIQUE DE CONFIDENTIALITÉ */}
      <View style={[styles.card, { backgroundColor: theme.carte, borderColor: theme.bordure }]}>
        <Text style={[styles.titreSection, { color: theme.orange }]}>🔒 Politique de Confidentialité</Text>
        <Text style={[styles.paragraphe, { color: theme.texte }]}>
          • <Text style={styles.gras}>Données collectées :</Text> Ivoire-quiz enregistre uniquement ton pseudo, tes scores et tes signalements d'erreurs. Aucune donnée bancaire ou sensible n'est demandée.{'\n\n'}
          • <Text style={styles.gras}>Utilisation éducative :</Text> Les informations servent uniquement à afficher ton classement et sauvegarder ta progression.{'\n\n'}
          • <Text style={styles.gras}>Sécurité :</Text> Tes données sont protégées sur nos serveurs sécurisés et ne sont jamais vendues à des tiers.
        </Text>
      </View>

      <Text style={[styles.version, { color: theme.sousTexte }]}>Ivoire-quiz • Version 1.0.0 🇨🇮</Text>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 18, borderRadius: 14, marginBottom: 16, borderWidth: 1 },
  titreSection: { fontSize: 17, fontWeight: 'bold', marginBottom: 12 },
  rowSwitch: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  desc: { fontSize: 13, lineHeight: 18 },
  paragraphe: { fontSize: 14, lineHeight: 22 },
  gras: { fontWeight: 'bold' },
  version: { textAlign: 'center', fontSize: 12, marginTop: 6 },
});
