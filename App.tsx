import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { addTask, remaining, removeTask, Task, toggleTask } from './src/tasks';

const APP_NAME = "Water Log";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');

  const submit = () => {
    setTasks((list) => addTask(list, title));
    setTitle('');
  };

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>
        {APP_NAME}
      </Text>
      <Text style={styles.subtitle}>{remaining(tasks)} left to do</Text>
      <View style={styles.row}>
        <TextInput
          accessibilityLabel="New task"
          placeholder="Add a task"
          value={title}
          onChangeText={setTitle}
          onSubmitEditing={submit}
          style={styles.input}
        />
        <Pressable accessibilityRole="button" onPress={submit} style={styles.button}>
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(t) => String(t.id)}
        ListEmptyComponent={<Text style={styles.empty}>Nothing here yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: item.done }}
              onPress={() => setTasks((list) => toggleTask(list, item.id))}
              style={styles.itemMain}
            >
              <Text style={[styles.itemText, item.done && styles.done]}>{item.title}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Delete ${item.title}`}
              onPress={() => setTasks((list) => removeTask(list, item.id))}
            >
              <Text style={styles.delete}>Delete</Text>
            </Pressable>
          </View>
        )}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', paddingTop: 64, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: '700', color: '#111' },
  subtitle: { marginTop: 4, marginBottom: 16, color: '#555' },
  row: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10 },
  button: { backgroundColor: '#2563eb', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
  empty: { color: '#777', marginTop: 24, textAlign: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemMain: { flex: 1 },
  itemText: { fontSize: 16, color: '#111' },
  done: { textDecorationLine: 'line-through', color: '#888' },
  delete: { color: '#dc2626' },
});
