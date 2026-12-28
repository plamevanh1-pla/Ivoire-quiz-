import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { COLORS } from '../theme/colors';
import { QUESTIONS_LOCALES } from '../data/questionsCI';
import { supabase } from '../config/supabase';

export default function QuizScreen({ route, navigation }: any) {
  const { categorie } = route.params;
  const listeQuestions =
    categorie === 'Toutes'
      ? QUESTIONS_LOCALES
      : QUESTIONS_LOCALES.filter((q) => q.categorie === categorie);

  const questionsJeu = listeQuestions.length > 0 ? listeQuestions.slice(0, 10) : QUESTIONS_LOCALES;

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chrono, setChrono] = useState(20);
  const [choixFait, setChoixFait] = useState<number | null>(null);

  const questionActuelle = questionsJeu[index];
  const couleursBoutons = [COLORS.bleu, COLORS.orange, COLORS.vert, COLORS.violet];

  useEffect(() => {
    if (choixFait !== null) return;
    if (chrono === 0) {
      setChoixFait(-1);
      return;
    }
    const timer = setTimeout(() => setChrono(chrono - 1), 1000);
    return () => clearTimeout(timer);
  }, [chrono, choixFait]);

  const repondre = (optionIndex: number) => {
    if (choixFait !== null) return;
    setChoixFait(optionIndex);
    if (optionIndex === questionActuelle.bonne_reponse) {
      setScore(score + 10);
    }
  };

  const suivant = () => {
    if (index + 1 < questionsJeu.length) {
      setIndex(index + 1);
      setChoixFait(null);
      setChrono(20);
    } else {
      navigation.replace('Result', { score, total: questionsJeu.length * 10, categorie });
    }
  };

  const signalerErreur = async () => {
    await supabase.from('signalements').insert({
      question_id: questionActuelle.id,
      message: 'Signalement depuis Ivoire-quiz',
    });
    Alert.alert('Merci !', 'Cette question a été signalée pour vérification.');
  };

  return (
    <View style={styles.container}>
      {/* Barre supérieure : Progression + Chrono 20s + Score */}
      <View style={styles.topBar}>
        <Text style={styles.infoText}>Question {index + 1}/{questionsJeu.length}</Text>
        <View style={[styles.chronoBadge, { backgroundColor: chrono <= 5 ? COLORS.rouge : COLORS.vert }]}>
          <Text style={styles.chronoText}>⏱ {chrono}s</Text>
        </View>
        <Text style={styles.infoText}>{score} pts</Text>
      </View>

      {/* Question */}
      <View style={styles.questionBox}>
        <Text style={styles.catLabel}>{questionActuelle.categorie}</Text>
        <Text style={styles.questionText}>{questionActuelle.question}</Text>
      </View>

      {/* 4 Propositions colorées */}
      {questionActuelle.options.map((opt, i) => {
        let bg = couleursBoutons[i];
        if (choixFait !== null) {
          if (i === questionActuelle.bonne_reponse) bg = COLORS.vert;
          else if (i === choixFait) bg = COLORS.rouge;
          else bg = '#94A3B8';
        }
        return (
          <TouchableOpacity
            key={i}
            style={[styles.optionBtn, { backgroundColor: bg }]}
            onPress={() => repondre(i)}
            disabled={choixFait !== null}
          >
            <Text style={styles.optionText}>{['A', 'B', 'C', 'D'][i]}. {opt}</Text>
          </TouchableOpacity>
        );
      })}

      {/* Explication immédiate */}
      {choixFait !== null && (
        <View style={styles.explicationBox}>
          <Text style={styles.explicationText}>
            {choixFait === -1 ? '⏰ Temps écoulé ! ' : ''}
            {questionActuelle.explication}
          </Text>
          <TouchableOpacity style={styles.btnSuivant} onPress={suivant}>
            <Text style={styles.btnSuivantText}>
              {index + 1 === questionsJeu.length ? 'Voir le résultat final →' : 'Question suivante →'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Bouton de signalement */}
      <TouchableOpacity style={styles.btnSignaler} onPress={signalerErreur}>
        <Text style={styles.btnSignalerText}>⚠️ Signaler une erreur sur cette question</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.fond, padding: 16 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  infoText: { fontWeight: 'bold', fontSize: 15, color: COLORS.texte },
  chronoBadge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  chronoText: { color: COLORS.blanc, fontWeight: 'bold', fontSize: 15 },
  questionBox: { backgroundColor: COLORS.blanc, padding: 18, borderRadius: 14, marginBottom: 16 },
  catLabel: { fontSize: 12, color: COLORS.orange, fontWeight: 'bold', marginBottom: 6 },
  questionText: { fontSize: 18, fontWeight: 'bold', color: COLORS.texte, lineHeight: 25 },
  optionBtn: { padding: 15, borderRadius: 12, marginBottom: 10 },
  optionText: { color: COLORS.blanc, fontSize: 16, fontWeight: 'bold' },
  explicationBox: { backgroundColor: COLORS.blanc, padding: 14, borderRadius: 12, marginTop: 8, borderLeftWidth: 4, borderLeftColor: COLORS.vert },
  explicationText: { fontSize: 14, color: COLORS.texte, marginBottom: 12 },
  btnSuivant: { backgroundColor: COLORS.orange, padding: 13, borderRadius: 10, alignItems: 'center' },
  btnSuivantText: { color: COLORS.blanc, fontWeight: 'bold', fontSize: 15 },
  btnSignaler: { marginTop: 'auto', alignItems: 'center', padding: 10 },
  btnSignalerText: { color: COLORS.gris, fontSize: 12 },
});
