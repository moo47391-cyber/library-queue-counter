import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable } from 'react-native';

export default function App() {
  const MAX = 20;
  const [count, setCount] = useState(0);

  const addPerson = () => {
    if (count < MAX) {
      setCount(count + 1);
    }
  };

  const removePerson = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  const isFull = count >= MAX;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>นับคิวเข้าห้องสมุด</Text>
      <Text style={styles.subtitle}>รับคิวทั้งหมด {MAX} คิว</Text>

      <View style={[styles.box, isFull && styles.boxFull]}>
        <Text style={styles.count}>{count}</Text>
        <Text style={styles.status}>
          {isFull ? 'คิวเต็มแล้ว' : 'ว่าง ' + (MAX - count) + ' คิว'}
        </Text>
      </View>

      <View style={styles.row}>
        <Pressable style={[styles.btn, styles.btnOut]} onPress={removePerson}>
          <Text style={styles.btnText}>- ออก</Text>
        </Pressable>

        <Pressable style={[styles.btn, styles.btnIn]} onPress={addPerson}>
          <Text style={styles.btnText}>+ เข้า</Text>
        </Pressable>
      </View>

      <Pressable onPress={reset}>
        <Text style={styles.reset}>รีเซ็ต</Text>
      </Pressable>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 24,
  },
  box: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  boxFull: {
    backgroundColor: '#dc2626',
  },
  count: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  status: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
    color: '#ffffff',
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  btnOut: {
    backgroundColor: '#dfa323',
  },
  btnIn: {
    backgroundColor: '#dfa323',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  reset: {
    fontSize: 16,
    color: '#64748b',
    textDecorationLine: 'underline',
  },
});