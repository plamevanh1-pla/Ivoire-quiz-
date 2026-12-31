import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Vibration } from 'react-native';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { COLORS } from '../theme/colors';
import { QUESTIONS_LOCALES } from '../data/questionsCI';
import { supabase } from '../config/supabase';

export default function QuizScreen({ route, navigation }: any) {
  const { categorie } = route.params;
  const listeQuestions =
    categorie === 'Toutes'
      ? QUESTIONS_LOCALES
      : QUESTIONS_LOCALES.filter((q) => q.categorie === categorie);

  // Mélange aléatoire et sélection de 10 questions par partie
  const [questionsJeu] = useState(() => {
    const base = listeQuestions.length > 0 ? [...listeQuestions] : [...QUESTIONS_LOCALES];
    return base.sort(() => Math.random() - 0.5).slice(0, 10);
  });

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chrono, setChrono] = useState(20);
  const [choixFait, setChoixFait] = useState<number | null>(null);
Fonction
  const questionActuelle = questionsJeu[index];
  const couleursBoutons = [COLORS.bleu, COLORS.orange, COLORS.vert, COLORS.violet];

  //  pour jouer un son bref (tic-tac / alarme)
  const jouerSonChrono = async (type: 'tic' | 'fin') => {
    try {
      const uri =
        type === 'tic'
          ? 'https://google.com'
          : 'https://google.com';
      const { sound } = await Audio.Sound.createAsync({ uri }, { shouldPlay: true });
      setTimeout(() => sound.unloadAsync(), 1500);
    } catch (e) {}
  };

    const parlerIA = async (texte: string) => {
    Speech.stop();
    const voixDispos = await Speech.getAvailableVoicesAsync();
    const meilleureVoix = voixDispos.find(
      (v) => v.language.includes('fr') && (v.quality === 'Enhanced' || v.name.toLowerCase().includes('network'))
    );

    Speech.speak(texte, {
      language: 'fr-FR',
      voice: meilleureVoix ? meilleureVoix.identifier : undefined,
      pitch: 1.05,
      rate: 1.15, // Plus dynamique et naturel
    });
  };
  

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  useEffect(() => {
    if (choixFait !== null) return;

    if (chrono === 0) {
      setChoixFait(-1);
      Vibration.vibrate(400);
      jouerSonChrono('fin');
      const bonneTexte = questionActuelle.options[questionActuelle.bonne_reponse];
      parlerIA(`Temps écoulé ! La bonne réponse était : ${bonneTexte}. ${questionActuelle.explication}`);
      return;
    }

    // Sonnerie tic-tac sur les 5 dernières secondes
    if (chrono <= 5) {
      jouerSonChrono('tic');
      Vibration.vibrate(80);
    }

    const timer = setTimeout(() => setChrono(chrono - 1), 1000);
    return () => clearTimeout(timer);
  }, [chrono, choixFait]);

  const repondre = (optionIndex: number) => {
    if (choixFait !== null) return;
    setChoixFait(optionIndex);
    const bonneTexte = questionActuelle.options[questionActuelle.bonne_reponse];

    if (optionIndex === questionActuelle.bonne_reponse) {
      setScore(score + 10);
      parlerIA(`Bravo ! Bonne réponse : ${bonneTexte}. ${questionActuelle.explication}`);
    } else {
      Vibration.vibrate(250);
      parlerIA(`Dommage ! La bonne réponse est : ${bonneTexte}. ${questionActuelle.explication}`);
    }
  };

  const suivant = () => {
    Speech.stop();
    if (index + 1 < questionsJeu.length) {
      setIndex(index + 1);
      setChoixFait(null);
      setChrono(20);
    } else {
      navigation.replace('Result', { score, total: questionsJeu.length * 10, categorie });
    }
  };

  const signalerErreur = async () => {
    await supabase.from('iq_signalements').insert({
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
          <Text style={styles.chronoText}>🔔 {chrono}s</Text>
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

      {/* Explication immédiate + Bouton réécouter l'IA */}
      {choixFait !== null && (
        <View style={styles.explicationBox}>
          <Text style={styles.explicationText}>
            {choixFait === -1 ? '⏰ Temps écoulé ! ' : ''}
            {questionActuelle.explication}
          </Text>
          <TouchableOpacity
            style={styles.btnVoix}
            onPress={() => parlerIA(questionActuelle.explication)}
          >
            <Text style={styles.btnVoixText}>🔊 Réécouter la voix IA</Text>
          </TouchableOpacity>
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
  questionBox: { backgroundColor: COLORS.blanc, padding: 18, borderRadius: 14, marginBottom: 14 },
  catLabel: { fontSize: 12, color: COLORS.orange, fontWeight: 'bold', marginBottom: 6 },
  questionText: { fontSize: 18, fontWeight: 'bold', color: COLORS.texte, lineHeight: 25 },
  optionBtn: { padding: 14, borderRadius: 12, marginBottom: 9 },
  optionText: { color: COLORS.blanc, fontSize: 16, fontWeight: 'bold' },
  explicationBox: { backgroundColor: COLORS.blanc, padding: 12, borderRadius: 12, marginTop: 6, borderLeftWidth: 4, borderLeftColor: COLORS.vert },
  explicationText: { fontSize: 14, color: COLORS.texte, marginBottom: 10 },
  btnVoix: { backgroundColor: '#E6F5EC', padding: 9, borderRadius: 8, alignItems: 'center', marginBottom: 8 },
  btnVoixText: { color: COLORS.vert, fontWeight: 'bold', fontSize: 13 },
  btnSuivant: { backgroundColor: COLORS.orange, padding: 13, borderRadius: 10, alignItems: 'center' },
  btnSuivantText: { color: COLORS.blanc, fontWeight: 'bold', fontSize: 15 },
  btnSignaler: { marginTop: 'auto', alignItems: 'center', padding: 8 },
  btnSignalerText: { color: COLORS.gris, fontSize: 12 },
});
