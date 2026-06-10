import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { db } from '../../firebaseConfig'; // Import our cloud database
import { collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore';

interface Task {
  id: string;
  title: string;
}


interface Task {
  id: string;
  title: string;
}

export default function TaskScreen() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const tasksQuery = query(collection(db, 'tasks'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(tasksQuery);
      const loadedTasks: Task[] = [];
      querySnapshot.forEach((doc) => {
        loadedTasks.push({ id: doc.id, title: doc.data().title });
      });
      setTasks(loadedTasks);
    } catch (error) {
      console.error("Error fetching documents: ", error);
    }
    setLoading(false);
  };

  const addTask = async () => {
    if (taskText.trim() === '') return;
    try {
      const docRef = await addDoc(collection(db, 'tasks'), {
        title: taskText,
        createdAt: new Date()
      });
      setTasks([{ id: docRef.id, title: taskText }, ...tasks]);
      setTaskText('');
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  return (
    <View className="flex-1 bg-slate-100 pt-16 px-5">
      <Text className="text-2xl font-bold text-slate-800 mb-5">🔥 Tailwind + Firebase</Text>

      <View className="flex-row mb-6">
        <TextInput
          className="flex-1 bg-white p-4 rounded-xl text-base border border-slate-200"
          placeholder="Save a task using Tailwind..."
          value={taskText}
          onChangeText={setTaskText}
        />
        <TouchableOpacity
          className="bg-orange-500 px-6 justify-center rounded-xl ml-3"
          onPress={addTask}
        >
          <Text className="text-white font-bold text-base">Save</Text>
        </TouchableOpacity>
      </View>

      <Text className="text-lg font-semibold text-slate-700 mb-3">
        Firebase Documents ({tasks.length})
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#f97316" className="mt-5" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View className="bg-white p-4 rounded-xl mb-3 border border-slate-200 shadow-sm">
              <Text className="text-base text-slate-800">{item.title}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
