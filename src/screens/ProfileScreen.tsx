import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../theme/ThemeContext';
import { supabase } from '../config/supabase';

const AVATARS = [
  { id: 'elephant', icon: '🐘', label: 'Éléphant' },
  { id: 'lion', icon: '🦁', label: 'Lion' },
  { id: 'panthere', icon: '🐆', label: 'Panthère' },
  { id: 'aigle', icon: '🦅', label: 'Aigle' },
  { id: 'garcon', icon: '👦🏾', label: 'Garçon' },
  { id: 'fille', icon: '👧🏾', label: 'Fille' },
  { id: 'homme', icon: '👨🏾', label: 'Homme' },
  { id: 'femme', icon: '👩🏾', label: 'Femme' },
  { id: 'etudiant', icon: '👨🏾‍🎓', label: 'Étudiant' },
  { id: 'etudiante', icon: '👩🏾‍🎓', label: 'Étudiante' },
  { id: 'prof_h', icon: '👨🏾‍🏫', label: 'Formateur' },
  { id: 'prof_f', icon: '👩🏾‍🏫', label: 'Formatrice' },
];

export default function ProfileScreen() {
  const { theme } = useTheme();
  const [avatar, setAvatar] = useState('🐘');
  const [nom, setNom] = useState('');
  const [pseudo, setPseudo] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [connecte, setConnecte] = useState(false);
  const [message, setMessage] = useState('');
  const [chargement, setChargement] = useState(true);
  const [modeEdition, setModeEdition] = useState(false);

  const [scoreTotal, setScoreTotal] = useState(0);
  const [partiesJouees, setPartiesJouees] = useState(0);
  const [bonnesReponses, setBonnesReponses] = useState(0);

  useEffect(() => { chargerProfil(); }, []);

  const chargerProfil = async () => {
    try {
      const p = await AsyncStorage.getItem('ivoire_quiz_pseudo');
      const n = await AsyncStorage.getItem('ivoire_quiz_nom');
      const av = await AsyncStorage.getItem('ivoire_quiz_avatar');
      const histRaw = await AsyncStorage.getItem('ivoire_quiz_historique');
      if (p) setPseudo(p);
      if (n) setNom(n);
      if (av) setAvatar(av);
      if (histRaw) {
        const hist = JSON.parse(histRaw);
        const totalPts = hist.reduce((acc: number, item: any) => acc + (item.score || 0), 0);
        setScoreTotal(totalPts);
        setPartiesJouees(hist.length);
        setBonnesReponses(Math.round(totalPts / 10));
      }
      const { data } = await supabase.auth.getUser();
      if (data?.user) {
        setConnecte(true);
        setEmail(data.user.email || '');
      }
      // Déjà un pseudo enregistré = on montre la carte, pas le formulaire
      setModeEdition(!p);
    } catch (e) {}
    setChargement(false);
  };

  const sauvegarderProfil = async () => {
    if (!pseudo.trim()) {
      setMessage('⚠️ Veuillez écrire un pseudo avant de valider.');
      return;
    }
    try {
      await AsyncStorage.setItem('ivoire_quiz_pseudo', pseudo.trim());
      await AsyncStorage.setItem('ivoire_quiz_nom', nom.trim());
      await AsyncStorage.setItem('ivoire_quiz_avatar', avatar);
      const { error } = await supabase.from('iq_scores_publics').upsert(
      { pseudo: pseudo.trim(), avatar: avatar, points_totaux: scoreTotal, parties_jouees: partiesJouees || 1, updated_at: new Date().toISOString() },
        { onConflict: 'pseudo' }
      );
      if (error) {
        setMessage('⚠️ Enregistré sur cet appareil, mais erreur Supabase : ' + error.message);
      } else {
        setMessage(`✅ Profil enregistré ! Bienvenue ${pseudo.trim()} !`);
        setModeEdition(false); // retour à la carte joueur
      }
    } catch (e) {
      setMessage('⚠️ Ton pseudo a été enregistré sur cet appareil seulement.');
      setModeEdition(false);
    }
  };

  const gererAuth = async (type: 'connexion' | 'inscription') => {
    if (!email.trim() || motDePasse.length < 6) {
      setMessage('⚠️ Entrez un e-mail valide et un mot de passe de 6 caractères minimum.');
      return;
    }
    if (type === 'inscription') {
      if (!pseudo.trim()) {
        setMessage('⚠️ Remplis d\'abord ton pseudo en haut de la page avant de créer ton compte.');
        setModeEdition(true);
        return;
      }
      const { error } = await supabase.auth.signUp({ email: email.trim(), password: motDePasse });
      if (error) { setMessage('⚠️ Erreur inscription : ' + error.message); return; }
      await AsyncStorage.setItem('ivoire_quiz_pseudo', pseudo.trim());
      await AsyncStorage.setItem('ivoire_quiz_nom', nom.trim());
      await AsyncStorage.setItem('ivoire_quiz_avatar', avatar);
      await supabase.from('iq_scores_publics').upsert(
      { pseudo: pseudo.trim(), avatar: avatar, points_totaux: scoreTotal, parties_jouees: partiesJouees || 1, updated_at: new Date().toISOString() },
        { onConflict: 'pseudo' }
      );
      setConnecte(true);
      setModeEdition(false);
      setMessage(`✅ Compte créé ! Bienvenue ${pseudo.trim()}, ton profil est enregistré.`);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: motDePasse });
      if (error) setMessage('⚠️ Erreur connexion : ' + error.message);
      else {
        setConnecte(true);
        setMessage('✅ Connecté ! Bon retour sur Ivoire-quiz.');
        chargerProfil();
      }
    }
  };

  const seDeconnecter = async () => {
    await supabase.auth.signOut();
    setConnecte(false);
    setMotDePasse('');
    setMessage('👋 Tu es déconnecté. À bientôt !');
  };

  const niveau = scoreTotal >= 500 ? 'Maître CI' : scoreTotal >= 200 ? 'Érudit' : scoreTotal >= 50 ? 'Apprenti' : 'Débutant';
  const rang = scoreTotal >= 500 ? 'Top 5%' : scoreTotal >= 200 ? 'Top 15%' : scoreTotal >= 50 ? 'Top 40%' : 'Nouveau';
  const badges = [
    partiesJouees >= 1 ? '🏅 Première partie' : null,
    bonnesReponses >= 10 ? '🎯 10 Bonnes réponses' : null,
    scoreTotal >= 200 ? '👑 Champion Ivoire' : null,
  ].filter(Boolean);

  if (chargement) {
    return (
      <View style={[styles.container, { backgroundColor: theme.fond }]}>
        <Text style={{ color: theme.texte, textAlign: 'center', marginTop: 40 }}>Chargement du profil...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.fond }]}>

      {/* ===== VUE CARTE : déjà inscrit / connecté ===== */}
      {!modeEdition ? (
        <View style={[styles.card, { backgroundColor: theme.carte, borderColor: theme.bordure, alignItems: 'center' }]}>
          <View style={styles.avatarCircle3D}>
            <Text style={{ fontSize: 52 }}>{avatar}</Text>
          </View>
          <Text style={{ color: theme.texte, fontSize: 26, fontWeight: 'bold' }}>{pseudo}</Text>
          <Text style={{ color: theme.orange, fontWeight: 'bold', marginTop: 4 }}>⭐ {niveau} • {rang}</Text>
          <Text style={{ color: theme.sousTexte, marginTop: 6, fontSize: 13 }}>
            👁️ C'est comme ça que les autres utilisateurs te voient
          </Text>
          <TouchableOpacity style={[styles.btnOrange, { alignSelf: 'stretch', marginTop: 16 }]} onPress={() => setModeEdition(true)}>
            <Text style={styles.btnTexte}>✏️ Modifier mon profil</Text>
          </TouchableOpacity>
          {message ? <Text style={{ color: theme.vert, fontWeight: 'bold', marginTop: 10, textAlign: 'center' }}>{message}</Text> : null}
        </View>
      ) : (
      /* ===== VUE FORMULAIRE : première fois ou modification ===== */
        <View style={[styles.card, { backgroundColor: theme.carte, borderColor: theme.bordure }]}>
          <Text style={[styles.sectionTitre, { color: theme.orange }]}>👤 Mon Identité Joueur</Text>
          <View style={styles.avatarPreviewBox}>
            <View style={styles.avatarCircle3D}><Text style={{ fontSize: 44 }}>{avatar}</Text></View>
            <Text style={[styles.label, { color: theme.sousTexte }]}>Choisis ton avatar (Animaux ou Personnages) :</Text>
          </View>
          <View style={styles.avatarGrid}>
            {AVATARS.map((item) => (
              <TouchableOpacity key={item.id}
                style={[styles.avatarBtn, { borderColor: avatar === item.icon ? theme.orange : theme.bordure, backgroundColor: avatar === item.icon ? 'rgba(255,130,0,0.12)' : theme.fond }]}
                onPress={() => setAvatar(item.icon)}>
                <Text style={{ fontSize: 28 }}>{item.icon}</Text>
                <Text style={[styles.avatarLabel, { color: theme.texte }]}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[styles.label, { color: theme.texte }]}>Nom & Prénoms (privé) :</Text>
          <TextInput style={[styles.input, { color: theme.texte, borderColor: theme.bordure }]} value={nom} onChangeText={setNom} placeholder="Ex: Kouassi Jean" placeholderTextColor={theme.sousTexte} />
          <Text style={[styles.label, { color: theme.texte }]}>Pseudo (visible dans le classement) * :</Text>
          <TextInput style={[styles.input, { color: theme.texte, borderColor: theme.bordure }]} value={pseudo} onChangeText={setPseudo} placeholder="Ex: Champion_CI" placeholderTextColor={theme.sousTexte} />
          <TouchableOpacity style={styles.btnVert} onPress={sauvegarderProfil}>
            <Text style={styles.btnTexte}>💾 Enregistrer mon profil</Text>
          </TouchableOpacity>
          {pseudo ? (
            <TouchableOpacity style={[styles.btnOrange, { marginTop: 10 }]} onPress={() => { setModeEdition(false); chargerProfil(); }}>
              <Text style={styles.btnTexte}>← Annuler</Text>
            </TouchableOpacity>
          ) : null}
          {message ? <Text style={{ color: theme.vert, fontWeight: 'bold', marginTop: 10, textAlign: 'center' }}>{message}</Text> : null}
        </View>
      )}

      <View style={[styles.card, { backgroundColor: theme.carte, borderColor: theme.bordure }]}>
        <Text style={[styles.sectionTitre, { color: theme.vert }]}>📊 Statistiques & Récompenses</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: theme.orange }]}>{niveau}</Text><Text style={[styles.statLab, { color: theme.sousTexte }]}>Niveau</Text></View>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: theme.vert }]}>{rang}</Text><Text style={[styles.statLab, { color: theme.sousTexte }]}>Rang</Text></View>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: theme.texte }]}>{scoreTotal}</Text><Text style={[styles.statLab, { color: theme.sousTexte }]}>Score total</Text></View>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: theme.texte }]}>{partiesJouees}</Text><Text style={[styles.statLab, { color: theme.sousTexte }]}>Parties jouées</Text></View>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: theme.vert }]}>{bonnesReponses}</Text><Text style={[styles.statLab, { color: theme.sousTexte }]}>Bonnes réponses</Text></View>
        </View>
        <Text style={[styles.label, { color: theme.texte, marginTop: 12 }]}>Badges débloqués :</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
          {badges.length > 0 ? badges.map((b, i) => (
            <View key={i} style={styles.badgePill}><Text style={{ color: '#009A44', fontWeight: 'bold', fontSize: 12 }}>{b}</Text></View>
          )) : <Text style={{ color: theme.sousTexte, fontSize: 13 }}>Joue ta première partie pour débloquer un badge !</Text>}
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: theme.carte, borderColor: theme.bordure }]}>
        <Text style={[styles.sectionTitre, { color: theme.orange }]}>
          🔐 {connecte ? `Compte connecté (${email})` : 'Connexion / Créer un compte'}
        </Text>
        {connecte ? (
          <TouchableOpacity style={styles.btnOrange} onPress={seDeconnecter}>
            <Text style={styles.btnTexte}>Se déconnecter</Text>
          </TouchableOpacity>
        ) : (
          <>
            <Text style={[styles.label, { color: theme.sousTexte }]}>Pour créer un compte, remplis d'abord ton pseudo en haut, puis ton e-mail et ton mot de passe ici :</Text>
            <TextInput style={[styles.input, { color: theme.texte, borderColor: theme.bordure }]} value={email} onChangeText={setEmail} placeholder="Adresse e-mail" keyboardType="email-address" autoCapitalize="none" placeholderTextColor={theme.sousTexte} />
            <TextInput style={[styles.input, { color: theme.texte, borderColor: theme.bordure }]} value={motDePasse} onChangeText={setMotDePasse} placeholder="Mot de passe (6 caractères min.)" secureTextEntry placeholderTextColor={theme.sousTexte} />
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity style={[styles.btnVert, { flex: 1 }]} onPress={() => gererAuth('connexion')}><Text style={styles.btnTexte}>Connexion</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.btnOrange, { flex: 1 }]} onPress={() => gererAuth('inscription')}><Text style={styles.btnTexte}>Créer un compte</Text></TouchableOpacity>
            </View>
          </>
        )}
      </View>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 16 },
  sectionTitre: { fontSize: 17, fontWeight: 'bold', marginBottom: 12 },
  label: { fontSize: 13, fontWeight: 'bold', marginBottom: 6 },
  avatarPreviewBox: { alignItems: 'center', marginBottom: 12 },
  avatarCircle3D: { width: 92, height: 92, borderRadius: 46, backgroundColor: '#FFF5EB', borderWidth: 3, borderColor: '#FF8200', justifyContent: 'center', alignItems: 'center', marginBottom: 8, elevation: 4 },
  avatarGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 14 },
  avatarBtn: { width: '23%', paddingVertical: 8, borderRadius: 12, borderWidth: 2, alignItems: 'center' },
  avatarLabel: { fontSize: 10, fontWeight: 'bold', marginTop: 3 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 15, marginBottom: 12 },
  btnVert: { backgroundColor: '#009A44', padding: 13, borderRadius: 10, alignItems: 'center' },
  btnOrange: { backgroundColor: '#FF8200', padding: 13, borderRadius: 10, alignItems: 'center' },
  btnTexte: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  statBox: { width: '30%', padding: 10, borderRadius: 10, backgroundColor: 'rgba(0,154,68,0.08)', alignItems: 'center' },
  statVal: { fontSize: 15, fontWeight: 'bold' },
  statLab: { fontSize: 11, marginTop: 2, textAlign: 'center' },
  badgePill: { backgroundColor: '#E6F5EC', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
});
