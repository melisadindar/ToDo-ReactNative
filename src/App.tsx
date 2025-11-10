import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddTask from './components/AddTask';

const App = () => {
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = (task: string) => {
    if (task.trim() === '') return;
    setTasks(prev => [...prev, task]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.text}>Yapılacaklar</Text>
        <Text style={styles.length}>{tasks.length}</Text>
      </View>

      <View style={styles.listContainer}>
        <FlatList
          data={tasks}
          keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (
            <TouchableOpacity
              onPress={() => {
                setTasks(prev => prev.filter((_, i) => i !== index));
              }}
            >
              <Text style={styles.listItem}>{item}</Text>
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
        <AddTask onAddTask={addTask} />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#102027',
    marginTop: Platform.OS === 'android' ? 25 : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  text: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffa500',
  },
  length: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffa500',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listItem: {
    color: '#fff',
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: '#7da453',
    minHeight: 40,
    paddingHorizontal: 10,
    textAlignVertical: 'center',
    marginVertical: 5,
    fontWeight: 'bold',
  },
  addTaskContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
});
