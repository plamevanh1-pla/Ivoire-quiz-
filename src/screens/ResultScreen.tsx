import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../theme/colors';
import { supabase } from '../config/supabase';
export default function ResultScreen({ route, navigation }: any) {
  const { score, total, categorie } = route.params;

     useEffect(() => {
    const sauverTout = async () => {
      try {
        // 1. Sauvegarde locale
        const brut = await AsyncStorage.getItem('ivoire_quiz_historique');
        const liste = brut ? JSON.parse(brut) : [];
        liste.unshift({ categorie, score, total, date: new Date().toLocaleDateString('fr-FR') });
        await AsyncStorage.setItem('ivoire_quiz_historique', JSON.stringify(liste.slice(0, 20)));

        // 2. Sauvegarde en ligne (Classement général)
        const pseudo = (await AsyncStorage.getItem('ivoire_quiz_pseudo')) || 'Joueur_CI';
        const { data: existant } = await supabase
          .from('iq_scores_publics')
          .select('*')
          .eq('pseudo', pseudo)
          .single();

        if (existant) {
          await supabase
            .from('iq_scores_publics')
            .update({
              points_totaux: existant.points_totaux + score,
              parties_jouees: existant.parties_jouees + 1,
              updated_at: new Date().toISOString(),
            })
            .eq('id', existant.id);
        } else {
          await supabase.from('iq_scores_publics').insert({
            pseudo,
            points_totaux: score,
            parties_jouees: 1,
          });
        }
      } catch (e) {}
    };
    sauverTout();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titre}>Partie terminée !</Text>
        <Text style={styles.cat}>{categorie}</Text>

        <View style={styles.cercle}>
          <Text style={styles.scoreTexte}>{score}</Text>
          <Text style={styles.totalTexte}>/ {total} pts</Text>
        </View>

        <Text style={styles.message}>
          {score >= total * 0.7
            ? 'Félicitations ! Excellent niveau sur la Côte d\'Ivoire.'
            : 'Bien joué ! Continue de t\'entraîner pour battre le record.'}
        </Text>

        <TouchableOpacity
          style={styles.btnRejouer}
          onPress={() => navigation.replace('Quiz', { categorie })}
        >
          <Text style={styles.btnTexte}>↻ Recommencer ce quiz</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnAccueil}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.btnAccueilTexte}>Retour à l'accueil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.fond, justifyContent: 'center', padding: 20 },
  card: { backgroundColor: COLORS.blanc, padding: 26, borderRadius: 18, alignItems: 'center', elevation: 3 },
  titre: { fontSize: 24, fontWeight: 'bold', color: COLORS.texte, marginBottom: 4 },
  cat: { fontSize: 13, color: COLORS.orange, fontWeight: 'bold', marginBottom: 20 },
  cercle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 6,
    borderColor: COLORS.vert,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#F4FBF7',
  },
  scoreTexte: { fontSize: 34, fontWeight: 'bold', color: COLORS.vert },
  totalTexte: { fontSize: 14, color: COLORS.gris },
  message: { textAlign: 'center', fontSize: 15, color: COLORS.texte, marginBottom: 24, lineHeight: 22 },
  btnRejouer: { backgroundColor: COLORS.vert, width: '100%', padding: 15, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
  btnTexte: { color: COLORS.blanc, fontWeight: 'bold', fontSize: 16 },
  btnAccueil: { backgroundColor: COLORS.orange, width: '100%', padding: 15, borderRadius: 12, alignItems: 'center' },
  btnAccueilTexte: { color: COLORS.blanc, fontWeight: 'bold', fontSize: 16 },
});
