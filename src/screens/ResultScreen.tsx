import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../theme/ThemeContext';
import { supabase } from '../config/supabase';

export default function ResultScreen({ route, navigation }: any) {
  const { theme } = useTheme();
  const { score, total, categorie } = route.params;

  useEffect(() => {
    const sauverTout = async () => {
      try {
        const brut = await AsyncStorage.getItem('ivoire_quiz_historique');
        const liste = brut ? JSON.parse(brut) : [];
        liste.unshift({ categorie, score, total, date: new Date().toLocaleDateString('fr-FR') });
        await AsyncStorage.setItem('ivoire_quiz_historique', JSON.stringify(liste.slice(0, 20)));

        const pseudo = (await AsyncStorage.getItem('ivoire_quiz_pseudo')) || 'Joueur_CI';
        const avatar = (await AsyncStorage.getItem('ivoire_quiz_avatar')) || '🐘';
        const { data: existant } = await supabase
          .from('iq_scores_publics')
          .select('*')
          .eq('pseudo', pseudo)
          .single();

        if (existant) {
          await supabase
            .from('iq_scores_publics')
            .update({
              avatar,
              points_totaux: existant.points_totaux + score,
              parties_jouees: existant.parties_jouees + 1,
              updated_at: new Date().toISOString(),
            })
            .eq('id', existant.id);
        } else {
          await supabase.from('iq_scores_publics').insert({
            pseudo,
            avatar,
            points_totaux: score,
            parties_jouees: 1,
          });
        }
      } catch (e) {}
    };
    sauverTout();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.fond }]}>
      <View style={[styles.card, { backgroundColor: theme.carte, borderColor: theme.bordure }]}>
        <Text style={[styles.titre, { color: theme.texte }]}>Partie terminée !</Text>
        <Text style={[styles.cat, { color: theme.orange }]}>{categorie}</Text>

        <View style={[styles.cercle, { borderColor: theme.vert, backgroundColor: theme.fond }]}>
          <Text style={[styles.scoreTexte, { color: theme.vert }]}>{score}</Text>
          <Text style={[styles.totalTexte, { color: theme.sousTexte }]}>/ {total} pts</Text>
        </View>

        <Text style={[styles.message, { color: theme.texte }]}>
          {score >= total * 0.7
            ? "Félicitations ! Excellent niveau sur la Côte d'Ivoire."
            : "Bien joué ! Continue de t'entraîner pour battre le record."}
        </Text>

        <TouchableOpacity
          style={[styles.btnRejouer, { backgroundColor: theme.vert }]}
          onPress={() => navigation.replace('Quiz', { categorie })}
        >
          <Text style={styles.btnTexte}>↻ Recommencer ce quiz</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnAccueil, { backgroundColor: theme.orange }]}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.btnTexte}>Retour à l'accueil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  card: { padding: 26, borderRadius: 18, alignItems: 'center', elevation: 3, borderWidth: 1 },
  titre: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  cat: { fontSize: 13, fontWeight: 'bold', marginBottom: 20 },
  cercle: { width: 130, height: 130, borderRadius: 65, borderWidth: 6, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  scoreTexte: { fontSize: 34, fontWeight: 'bold' },
  totalTexte: { fontSize: 14 },
  message: { textAlign: 'center', fontSize: 15, marginBottom: 24, lineHeight: 22 },
  btnRejouer: { width: '100%', padding: 15, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
  btnTexte: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
  btnAccueil: { width: '100%', padding: 15, borderRadius: 12, alignItems: 'center' },
});
