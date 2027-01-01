import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Vibration, Animated } from 'react-native';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { COLORS } from '../theme/colors';
import { useTheme } from '../theme/ThemeContext';
import { QUESTIONS_LOCALES } from '../data/questionsCI';
import { supabase } from '../config/supabase';

export default function QuizScreen({ route, navigation }: any) {
  const { theme } = useTheme();
  const { categorie } = route.params;
  const listeQuestions =
    categorie === 'Toutes'
      ? QUESTIONS_LOCALES
      : QUESTIONS_LOCALES.filter((q) => q.categorie === categorie);

  const [questionsJeu] = useState(() => {
    const base = listeQuestions.length > 0 ? [...listeQuestions] : [...QUESTIONS_LOCALES];
    return base.sort(() => Math.random() - 0.5).slice(0, 10);
  });

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chrono, setChrono] = useState(20);
  const [choixFait, setChoixFait] = useState<number | null>(null);

  const lumiereAnim = useRef(new Animated.Value(0)).current;
  const pointLumineux = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const boucleCouleur = Animated.loop(
      Animated.timing(lumiereAnim, { toValue: 3, duration: 2400, useNativeDriver: false })
    );
    const boucleCircuit = Animated.loop(
      Animated.timing(pointLumineux, { toValue: 4, duration: 2000, useNativeDriver: false })
    );
    boucleCouleur.start();
    boucleCircuit.start();
    return () => {
      boucleCouleur.stop();
      boucleCircuit.stop();
    };
  }, []);

    const couleurBordureAnimee = lumiereAnim.interpolate({
    inputRange: [0.0, 1.0, 2.0, 3.0],
    outputRange: [COLORS.orange, '#FFD700', COLORS.vert, COLORS.orange],
  });

  const posGauche = pointLumineux.interpolate({
    inputRange: [0.0, 1.0, 2.0, 3.0, 4.0],
    outputRange: ['0%', '92%', '92%', '0%', '0%'],
  });
  const posHaut = pointLumineux.interpolate({
    inputRange: [0.0, 1.0, 2.0, 3.0, 4.0],
    outputRange: ['0%', '0%', '88%', '88%', '0%'],
  });
  
  
  const questionActuelle = questionsJeu[index];
  const couleursBoutons = [COLORS.bleu, COLORS.orange, COLORS.vert, COLORS.violet];

  const jouerSonChrono = async (type: 'tic' | 'fin') => {
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
      });

      const fichierAudio =
        type === 'tic'
          ? require('../../assets/tic.mp3')
          : require('../../assets/alarme.mp3');

      const { sound } = await Audio.Sound.createAsync(fichierAudio, {
        shouldPlay: true,
        volume: 1.0,
      });

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (e) {}
  };

  const parlerIA = async (texte: string) => {
    try {
      Speech.stop();
      const voixDispos = await Speech.getAvailableVoicesAsync();
      const meilleureVoix = voixDispos.find(
        (v) => v.language.includes('fr') && (v.quality === 'Enhanced' || v.name.toLowerCase().includes('network'))
      );
      Speech.speak(texte, {
        language: 'fr-FR',
        voice: meilleureVoix ? meilleureVoix.identifier : undefined,
        pitch: 1.05,
        rate: 1.12,
      });
    } catch (e) {}
  };

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  useEffect(() => {
    if (questionActuelle && choixFait === null) {
      parlerIA(`Question ${index + 1}. ${questionActuelle.question}`);
    }
  }, [index]);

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

    jouerSonChrono('tic');
    if (chrono <= 5) {
      Vibration.vibrate(100);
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
    <View style={[styles.container, { backgroundColor: theme.fond }]}>
      <View style={styles.topBar}>
        <Text style={[styles.infoText, { color: theme.texte }]}>Question {index + 1}/{questionsJeu.length}</Text>
        <View style={[styles.chronoBadge, { backgroundColor: chrono <= 5 ? COLORS.rouge : COLORS.vert }]}>
          <Text style={styles.chronoText}>🔔 {chrono}s</Text>
        </View>
        <Text style={[styles.infoText, { color: theme.texte }]}>{score} pts</Text>
      </View>

      <Animated.View
        style={[
          styles.questionBox,
          {
            backgroundColor: theme.carte,
            borderColor: couleurBordureAnimee,
            shadowColor: couleurBordureAnimee,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.etincelle,
            {
              left: posGauche,
              top: posHaut,
              backgroundColor: couleurBordureAnimee,
            },
          ]}
        />
        <Text style={styles.catLabel}>{questionActuelle.categorie}</Text>
        <Text style={[styles.questionText, { color: theme.texte }]}>{questionActuelle.question}</Text>
      </Animated.View>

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

      {choixFait !== null && (
        <View style={[styles.explicationBox, { backgroundColor: theme.carte }]}>
          <Text style={[styles.explicationText, { color: theme.texte }]}>
            {choixFait === -1 ? '⏰ Temps écoulé ! ' : ''}
            {questionActuelle.explication}
          </Text>
          <TouchableOpacity style={styles.btnVoix} onPress={() => parlerIA(questionActuelle.explication)}>
            <Text style={styles.btnVoixText}>🔊 Réécouter la voix IA</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnSuivant} onPress={suivant}>
            <Text style={styles.btnSuivantText}>
              {index + 1 === questionsJeu.length ? 'Voir le résultat final →' : 'Question suivante →'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity style={styles.btnSignaler} onPress={signalerErreur}>
        <Text style={[styles.btnSignalerText, { color: theme.sousTexte }]}>⚠️ Signaler une erreur sur cette question</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  infoText: { fontWeight: 'bold', fontSize: 15 },
  chronoBadge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  chronoText: { color: COLORS.blanc, fontWeight: 'bold', fontSize: 15 },
  questionBox: {
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 3,
    elevation: 6,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  etincelle: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    opacity: 0.85,
  },
  catLabel: { fontSize: 12, color: COLORS.orange, fontWeight: 'bold', marginBottom: 6 },
  questionText: { fontSize: 18, fontWeight: 'bold', lineHeight: 25 },
  optionBtn: { padding: 14, borderRadius: 12, marginBottom: 9 },
  optionText: { color: COLORS.blanc, fontSize: 16, fontWeight: 'bold' },
  explicationBox: { padding: 12, borderRadius: 12, marginTop: 6, borderLeftWidth: 4, borderLeftColor: COLORS.vert },
  explicationText: { fontSize: 14, marginBottom: 10 },
  btnVoix: { backgroundColor: '#E6F5EC', padding: 9, borderRadius: 8, alignItems: 'center', marginBottom: 8 },
  btnVoixText: { color: COLORS.vert, fontWeight: 'bold', fontSize: 13 },
  btnSuivant: { backgroundColor: COLORS.orange, padding: 13, borderRadius: 10, alignItems: 'center' },
  btnSuivantText: { color: COLORS.blanc, fontWeight: 'bold', fontSize: 15 },
  btnSignaler: { marginTop: 'auto', alignItems: 'center', padding: 8 },
  btnSignalerText: { fontSize: 12 },
});

 
