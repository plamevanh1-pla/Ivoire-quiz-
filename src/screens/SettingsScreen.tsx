  import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, StyleSheet } from 'react-native';
import { useTheme, ThemeChoice } from '../theme/ThemeContext';

export default function SettingsScreen() {
  const { theme, choixTheme, changerTheme } = useTheme();
  const [modalApparence, setModalApparence] = useState(false);
  const [dossierOuvert, setDossierOuvert] = useState<'aide' | 'confidentialite' | null>(null);

  const libelleTheme =
    choixTheme === 'clair' ? '☀️ Clair' : choixTheme === 'sombre' ? '🌙 Sombre' : '📱 Par défaut (Système)';

  const basculerDossier = (nom: 'aide' | 'confidentialite') => {
    setDossierOuvert(dossierOuvert === nom ? null : nom);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.fond }]}>
      {/* ONGLET APPARENCE */}
      <TouchableOpacity
        style={[styles.dossierBtn, { backgroundColor: theme.carte, borderColor: theme.bordure }]}
        onPress={() => setModalApparence(true)}
      >
        <View style={{ flex: 1 }}>
          <Text style={[styles.dossierTitre, { color: theme.texte }]}> Apparence</Text>
          <Text style={[styles.dossierSous, { color: theme.sousTexte }]}>Mode actuel : {libelleTheme}</Text>
        </View>
        <Text style={{ color: theme.orange, fontWeight: 'bold', fontSize: 16 }}>Modifier ▾</Text>
      </TouchableOpacity>

      {/* DOSSIER 1 : COMMENT UTILISER L'APPLICATION */}
      <TouchableOpacity
        style={[styles.dossierBtn, { backgroundColor: theme.carte, borderColor: theme.bordure }]}
        onPress={() => basculerDossier('aide')}
      >
        <View style={{ flex: 1 }}>
          <Text style={[styles.dossierTitre, { color: theme.texte }]}> Comment utiliser Ivoire-quiz</Text>
          <Text style={[styles.dossierSous, { color: theme.sousTexte }]}>Appuyer pour ouvrir le guide</Text>
        </View>
        <Text style={{ color: theme.vert, fontWeight: 'bold', fontSize: 18 }}>
          {dossierOuvert === 'aide' ? '▲' : '▼'}
        </Text>
      </TouchableOpacity>

      {dossierOuvert === 'aide' && (
        <View style={[styles.contenuDossier, { backgroundColor: theme.carte, borderColor: theme.bordure }]}>
          <Text style={[styles.texteDossier, { color: theme.texte }]}>
            • <Text style={styles.gras}>1. Profil :</Text> Configure ton avatar, ton nom et ton pseudo pour sauvegarder tes points et badges.{'\n\n'}
            • <Text style={styles.gras}>2. Jeu & Chrono :</Text> Écoute la question lue par la voix IA et réponds avant la fin des 20 secondes.{'\n\n'}
            • <Text style={styles.gras}>3. Points & Rangs :</Text> Chaque bonne réponse vaut 10 points et fait évoluer ton niveau et ton rang.
          </Text>
        </View>
      )}

      {/* DOSSIER 2 : POLITIQUE DE CONFIDENTIALITÉ */}
      <TouchableOpacity
        style={[styles.dossierBtn, { backgroundColor: theme.carte, borderColor: theme.bordure }]}
        onPress={() => basculerDossier('confidentialite')}
      >
        <View style={{ flex: 1 }}>
          <Text style={[styles.dossierTitre, { color: theme.texte }]}> Politique de confidentialité</Text>
          <Text style={[styles.dossierSous, { color: theme.sousTexte }]}>Appuyer pour consulter</Text>
        </View>
        <Text style={{ color: theme.vert, fontWeight: 'bold', fontSize: 18 }}>
          {dossierOuvert === 'confidentialite' ? '▲' : '▼'}
        </Text>
      </TouchableOpacity>

      {dossierOuvert === 'confidentialite' && (
        <View style={[styles.contenuDossier, { backgroundColor: theme.carte, borderColor: theme.bordure }]}>
          <Text style={[styles.texteDossier, { color: theme.texte }]}>
            • <Text style={styles.gras}>Données collectées :</Text> Uniquement ton pseudo, ton avatar, ton e-mail de connexion (facultatif) et tes scores.{'\n\n'}
            • <Text style={styles.gras}>Protection :</Text> Aucune donnée n'est revendue ou partagée à des tiers.{'\n\n'}
            • <Text style={styles.gras}>Usage éducatif :</Text> Application conçue pour valoriser la culture et l'éducation en Côte d'Ivoire.
          </Text>
        </View>
      )}

      {/* FICHE MODALE POUR CHOISIR L'APPARENCE */}
      <Modal visible={modalApparence} transparent animationType="slide">
        <View style={styles.modalFond}>
          <View style={[styles.modalFiche, { backgroundColor: theme.carte }]}>
            <Text style={[styles.modalTitre, { color: theme.texte }]}>Choisir l'apparence</Text>
            {([
              { id: 'clair', label: '☀️ Mode Clair' },
              { id: 'sombre', label: '🌙 Mode Sombre' },
              { id: 'systeme', label: '📱 Par défaut (Téléphone)' },
            ] as { id: ThemeChoice; label: string }[]).map((opt) => (
              <TouchableOpacity
                key={opt.id}
                style={[
                  styles.choixOption,
                  { borderColor: choixTheme === opt.id ? theme.orange : theme.bordure },
                ]}
                onPress={() => {
                  changerTheme(opt.id);
                  setModalApparence(false);
                }}
              >
                <Text style={[styles.choixTexte, { color: theme.texte }]}>{opt.label}</Text>
                <Text style={{ color: theme.orange, fontWeight: 'bold' }}>
                  {choixTheme === opt.id ? '●' : '○'}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.btnFermer} onPress={() => setModalApparence(false)}>
              <Text style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    <View style={{ alignItems: 'center', marginTop: 30, marginBottom: 20 }}>
  <Text style={{ color: theme.sousTexte, fontSize: 13 }}>
    © 2027 Ivoire Quiz • Côte d'Ivoire 
  </Text>
  <Text style={{ color: theme.sousTexte, fontSize: 12, marginTop: 4 }}>
    Tous droits réservés
  </Text>
</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  dossierBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  dossierTitre: { fontSize: 16, fontWeight: 'bold', marginBottom: 3 },
  dossierSous: { fontSize: 12 },
  contenuDossier: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    marginTop: -4,
  },
  texteDossier: { fontSize: 14, lineHeight: 21 },
  gras: { fontWeight: 'bold' },
  modalFond: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalFiche: { padding: 22, borderTopLeftRadius: 22, borderTopRightRadius: 22 },
  modalTitre: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  choixOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 10,
  },
  choixTexte: { fontSize: 16, fontWeight: '600' },
  btnFermer: {
    backgroundColor: '#FF8200',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
});

