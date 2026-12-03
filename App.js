import { useCallback, useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';

const criarTabela = (db) =>
  db.execAsync(
    `CREATE TABLE IF NOT EXISTS tarefas (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       texto TEXT NOT NULL
     );`
  );

function Lista({ irParaNova }) {
  const db = useSQLiteContext();
  const [itens, setItens] = useState([]);

  const carregar = useCallback(
    () => db.getAllAsync('SELECT * FROM tarefas ORDER BY id DESC').then(setItens),
    [db]
  );

  useEffect(() => { carregar(); }, [carregar]);

  const excluir = async (id) => {
    await db.runAsync('DELETE FROM tarefas WHERE id = ?', id);
    carregar();
  };

  return (
    <View style={s.container}>
      <Text style={s.titulo}>Tarefas</Text>
      <Button title="Nova tarefa" onPress={irParaNova} />
      <FlatList
        data={itens}
        keyExtractor={(i) => String(i.id)}
        ListEmptyComponent={<Text style={s.vazio}>Nenhuma tarefa cadastrada.</Text>}
        renderItem={({ item }) => (
          <View style={s.item}>
            <Text style={s.texto}>{item.texto}</Text>
            <Button title="Excluir" color="#c0392b" onPress={() => excluir(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

function Nova({ voltar }) {
  const db = useSQLiteContext();
  const [texto, setTexto] = useState('');
  const [erro, setErro] = useState('');

  const salvar = async () => {
    if (!texto.trim()) return setErro('Digite uma tarefa.');
    await db.runAsync('INSERT INTO tarefas (texto) VALUES (?)', texto.trim());
    voltar();
  };

  return (
    <View style={s.container}>
      <Text style={s.titulo}>Nova tarefa</Text>
      <TextInput
        style={s.input}
        placeholder="Descrição da tarefa"
        value={texto}
        onChangeText={(t) => { setTexto(t); setErro(''); }}
      />
      {!!erro && <Text style={s.erro}>{erro}</Text>}
      <Button title="Salvar" onPress={salvar} />
      <Button title="Voltar" color="#777" onPress={voltar} />
    </View>
  );
}

export default function App() {
  const [tela, setTela] = useState('lista');

  return (
    <SQLiteProvider databaseName="app.db" onInit={criarTabela}>
      {tela === 'lista'
        ? <Lista irParaNova={() => setTela('nova')} />
        : <Nova voltar={() => setTela('lista')} />}
    </SQLiteProvider>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 56, gap: 12 },
  titulo: { fontSize: 24, fontWeight: 'bold' },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#ddd' },
  texto: { fontSize: 16, flex: 1 },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 10, fontSize: 16 },
  erro: { color: '#c0392b' },
  vazio: { textAlign: 'center', marginTop: 24, color: '#777' },
});