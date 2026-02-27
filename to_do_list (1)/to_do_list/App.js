import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';

export default function App() {
  // State 1: tracks what the user types in the input box
  const [goalText, setGoalText] = useState('');

  // State 2: stores the list of all added goals
  const [goalsList, setGoalsList] = useState([]);

  // Function: handles the "ADD GOAL" button press
  function addGoalHandler() {
    // Don't add empty items
    if (goalText.trim().length === 0) return;

    setGoalsList((currentGoals) => [
      ...currentGoals,
      { id: Math.random().toString(), text: goalText },
    ]);

    // Clear the input after adding
    setGoalText('');
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar backgroundColor="#6A0DAD" barStyle="light-content" />

      {/* ── HEADER ── */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>To-Do List</Text>
      </View>

      {/* ── INPUT ROW ── */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter a goal..."
          placeholderTextColor="#aaa"
          value={goalText}
          onChangeText={setGoalText} // State 1 updater
        />
        <TouchableOpacity style={styles.addButton} onPress={addGoalHandler}>
          <Text style={styles.addButtonText}>ADD GOAL</Text>
        </TouchableOpacity>
      </View>

      {/* ── GOALS LIST (FlatList handles scrolling automatically) ── */}
      <FlatList
        data={goalsList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.goalItem}>
            <Text style={styles.goalText}>{item.text}</Text>
          </View>
        )}
        style={styles.list}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

// ── STYLES ──────────────────────────────────────────────
const PURPLE = '#6A0DAD';   // Primary color
const WHITE  = '#FFFFFF';   // Background / text on purple
const BORDER = '#9B59B6';   // Lighter purple for borders

const styles = StyleSheet.create({
  // Full screen wrapper
  screen: {
    flex: 1,
    backgroundColor: WHITE,
  },

  // Purple banner at the top
  header: {
    backgroundColor: PURPLE,
    paddingVertical: 20,
    alignItems: 'center',
    elevation: 4,          // Android shadow
    shadowColor: '#000',   // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  headerTitle: {
    color: WHITE,
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  // Row with TextInput + Button
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    gap: 10,
  },
  input: {
    flex: 1,                  // Takes all available width
    borderWidth: 1.5,
    borderColor: BORDER,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#faf7ff',
  },
  addButton: {
    backgroundColor: PURPLE,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
  },
  addButtonText: {
    color: WHITE,
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 0.5,
  },

  // FlatList container
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },

  // Each goal row
  goalItem: {
    backgroundColor: PURPLE,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginBottom: 8,
  },
  goalText: {
    color: WHITE,
    fontSize: 16,
  },
});