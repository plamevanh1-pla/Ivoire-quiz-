import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../theme/colors';
import { useTheme } from '../theme/ThemeContext';
import { CATEGORIES } from '../data/questionsCI';

export default function HomeScreen({ navigation }: any) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [menuOuvert, setMenuOuvert] = useState(false);

  const allerVers = (ecran: string, params?: any) => {
    setMenuOuvert(false);
    navigation.navigate(ecran, params);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.fond }}>
      <View style={[styles.topNav, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => setMenuOuvert(true)} style={styles.iconBtn}>
          <Text style={styles.iconTxt}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Ivoire-quiz 🇨🇮</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.iconBtn}>
          <Text style={styles.iconTxt}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={styles.drapeau}>
          <View style={{ flex: 1, backgroundColor: COLORS.orange }} />
          <View style={{ flex: 1, backgroundColor: COLORS.blanc }} />
          <View style={{ flex: 1, backgroundColor: COLORS.vert }} />
        </View>

        <View style={styles.header}>
          <Text style={styles.titre}>Bienvenue sur Ivoire-quiz 🇨🇮</Text>
          <Text style={styles.sousTitre}>Apprends, joue et découvre la Côte d'Ivoire</Text>
        </View>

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
        </View>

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

      <Modal visible={menuOuvert} transparent animationType="fade">
        <View style={styles.drawerOverlay}>
          <View style={[styles.drawerBox, { backgroundColor: theme.carte, paddingTop: insets.top + 22 }]}>
            <Text style={[styles.drawerHeader, { color: COLORS.orange }]}>Ivoire-quiz 🇨🇮</Text>

            <TouchableOpacity style={styles.drawerItem} onPress={() => allerVers('Home')}>
              <Text style={[styles.drawerTxt, { color: theme.texte }]}>🏠 Accueil</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.drawerItem} onPress={() => allerVers('Quiz', { categorie: 'Toutes' })}>
              <Text style={[styles.drawerTxt, { color: theme.texte }]}>🎯 Quiz Rapide</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.drawerItem} onPress={() => allerVers('Profile')}>
              <Text style={[styles.drawerTxt, { color: theme.texte }]}>👤 Mon Profil & Compte</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.drawerItem} onPress={() => allerVers('Leaderboard')}>
              <Text style={[styles.drawerTxt, { color: theme.texte }]}>🏆 Classement des Gagnants</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.drawerItem} onPress={() => allerVers('Settings')}>
              <Text style={[styles.drawerTxt, { color: theme.texte }]}>⚙️ Paramètres, Aide & Confidentialité</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnFermerMenu} onPress={() => setMenuOuvert(false)}>
              <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Fermer le menu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  topNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.orange, paddingHorizontal: 14, paddingBottom: 8 },
  iconBtn: { padding: 6 },
  iconTxt: { fontSize: 22, color: COLORS.blanc, fontWeight: 'bold' },
  topTitle: { color: COLORS.blanc, fontSize: 16, fontWeight: 'bold' },
  drapeau: { flexDirection: 'row', height: 6 },
  header: { backgroundColor: COLORS.orange, padding: 20, alignItems: 'center' },
  titre: { fontSize: 22, fontWeight: 'bold', color: COLORS.blanc, marginBottom: 4 },
  sousTitre: { fontSize: 13, color: COLORS.blanc, opacity: 0.95 },
  actionsBox: { padding: 16 },
  btnCommencer: { backgroundColor: COLORS.vert, padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 12 },
  btnCommencerTexte: { color: COLORS.blanc, fontSize: 17, fontWeight: 'bold' },
  rowBtns: { flexDirection: 'row', gap: 10 },
  btnSecondaire: { flex: 1, padding: 12, borderRadius: 10, borderWidth: 2, alignItems: 'center' },
  btnSecTexte: { fontWeight: 'bold', fontSize: 14 },
  sectionTitre: { fontSize: 17, fontWeight: 'bold', marginHorizontal: 16, marginBottom: 10 },
  catCard: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 10, padding: 14, borderRadius: 12, borderLeftWidth: 5, borderLeftColor: COLORS.orange },
  catNumero: { fontWeight: 'bold', color: COLORS.vert, marginRight: 12, fontSize: 15 },
  catNom: { flex: 1, fontSize: 15, fontWeight: '600' },
  catFleche: { fontSize: 18, color: COLORS.orange, fontWeight: 'bold' },
  drawerOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', flexDirection: 'row' },
  drawerBox: { width: '75%', padding: 22, justifyContent: 'space-between' },
  drawerHeader: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  drawerItem: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(148,163,184,0.2)' },
  drawerTxt: { fontSize: 16, fontWeight: '600' },
  btnFermerMenu: { backgroundColor: COLORS.vert, padding: 13, borderRadius: 10, alignItems: 'center', marginTop: 20 },
});
