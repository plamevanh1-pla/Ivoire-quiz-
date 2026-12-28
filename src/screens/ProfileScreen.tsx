import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../theme/colors';

export default function ProfileScreen() {
  const [pseudo, setPseudo] = useState('Champion CI');
  const [historique, setHistorique] = useState<any[]>([]);

  useEffect(() => {
    const charger = async () => {
      const nom = await AsyncStorage.getItem('ivoire_quiz_pseudo');
      if (nom) setPseudo(nom);
      const hist = await AsyncStorage.getItem('ivoire_quiz_historique');
      if (hist) setHistorique(JSON.parse(hist));
    };
    charger();
  }, []);

  const enregistrerPseudo = async () => {
    await AsyncStorage.setItem('ivoire_quiz_pseudo', pseudo);
    Alert.alert('Succès', 'Votre profil a été mis à jour !');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Votre pseudo de joueur :</Text>
        <TextInput
          style={styles.input}
          value={pseudo}
          onChangeText={setPseudo}
          placeholder="Entrez votre pseudo"
        />
        <TouchableOpacity style={styles.btn} onPress={enregistrerPseudo}>
          <Text style={styles.btnTexte}>Enregistrer mon profil</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitre}>Historique de mes parties</Text>
      <FlatList
        data={historique}
        keyExtractor={(_, i) => String(i)}
        ListEmptyComponent={<Text style={styles.vide}>Aucune partie enregistrée pour l'instant.</Text>}
        renderItem={({ item }) => (
          <View style={styles.histRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.histCat}>{item.categorie}</Text>
              <Text style={styles.histDate}>{item.date}</Text>
            </View>
            <Text style={styles.histScore}>{item.score}/{item.total} pts</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.fond, padding: 16 },
  card: { backgroundColor: COLORS.blanc, padding: 16, borderRadius: 14, marginBottom: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: COLORS.texte, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 12, fontSize: 15, marginBottom: 12 },
  btn: { backgroundColor: COLORS.orange, padding: 13, borderRadius: 10, alignItems: 'center' },
  btnTexte: { color: COLORS.blanc, fontWeight: 'bold', fontSize: 15 },
  sectionTitre: { fontSize: 16, fontWeight: 'bold', color: COLORS.texte, marginBottom: 10 },
  vide: { textAlign: 'center', color: COLORS.gris, marginTop: 20 },
  histRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.blanc, padding: 14, borderRadius: 10, marginBottom: 8 },
  histCat: { fontWeight: 'bold', color: COLORS.texte, fontSize: 14 },
  histDate: { fontSize: 12, color: COLORS.gris },
  histScore: { fontWeight: 'bold', color: COLORS.vert, fontSize: 15 },
});
