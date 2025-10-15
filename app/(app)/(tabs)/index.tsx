import Iconicons from '@expo/vector-icons/MaterialIcons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Checkbox } from 'expo-checkbox';
import { useEffect, useState } from "react";
import {
    FlatList,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type TodoType = {
  id: number;
  task: string;
  isDone: boolean;
};

export default function Index() {
  const todoData = [
    { id: 11111, task: "Buy groceries", isDone: true },
    { id: 111112, task: "Walk the dog", isDone: false },
    { id: 111113, task: "Read a book", isDone: false },
  ];

  const [todos, setTodos] = useState<TodoType[]>(todoData);
  const [todoText, settodoText] = useState<string>("");

  const deleteTodo = async (id: number) => {
    try {
      const newTodos= todos.filter((todo) => todo.id !== id);
      
      await AsyncStorage.setItem("my-todos", JSON.stringify(newTodos));
      setTodos(newTodos);
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };
  const handledone = async (id: number) => {
    try {
      const newTodos = todos.map((todo) => {
        if (todo.id === id) {
          todo.isDone = !todo.isDone;
        }
        return todo;
      });

      await AsyncStorage.setItem("todos", JSON.stringify(newTodos));
      setTodos(newTodos);
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  const addTodo = async () => {
    try {
      const newTodo: TodoType = {
        id: Date.now(),
        task: todoText,
      isDone: false,
    };
    todos.push(newTodo);
    setTodos([...todos]);
    await AsyncStorage.setItem("todos", JSON.stringify((todos)));
    settodoText("");
    Keyboard.dismiss();
  } 
  catch (error) {
    console.error("Error adding todo:", error);
  }
};

useEffect(() => {
  const getTodos = async () => {
    try {
      const storedTodos = await AsyncStorage.getItem("todos");
      if (storedTodos !== null) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  getTodos();
}, []);



  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text>To do list</Text>
      </View>

      {/* Add Bar */}
      <View style={styles.addbar}>
        <TextInput style={styles.addInput } 
        placeholder="Add a new task" 
        value={todoText} 
        onChangeText={(text) => settodoText(text)} />
        <TouchableOpacity onPress={() => addTodo()}>
          <Iconicons name="add" size={24} color="#000000ff" />
        </TouchableOpacity>
      </View>

      {/* Todo Container */}
      <View style={styles.toDoContainer} >
        <FlatList
          data={[...todos].reverse()}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.toDoInfo}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <Checkbox value={item.isDone} onValueChange={() => handledone(item.id)} />
                <Text
                  style={{
                    color: "white",
                    fontSize: 16,
                    textDecorationLine: item.isDone ? "line-through" : "none",
                  }}
                >
                  {item.task}
                </Text>
              </View>
              <TouchableOpacity onPress={() => deleteTodo(item.id)}>
                <Iconicons name="delete" size={24} color="#000000ff" />
              </TouchableOpacity>
            </View>
          )}
        />
        </View>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#031526",
  },
  header: {
    padding: 16,
    backgroundColor: "#ffffffff",
  },
  toDoContainer: {
    margin: 16,
    borderRadius: 18,
    height: 600,
    padding: 16,
    backgroundColor: "#24394fff",
  },
  toDoInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    gap: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#7b7b7bff",
  },
  addbar: {
    padding: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    margin: 16,
    borderRadius: 8,
    backgroundColor: "#24394fff",
  },
  addInput: {
    flex: 1,
    marginRight: 8,
    color: "white",
  },
});
