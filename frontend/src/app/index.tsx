import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';

type Filme = {
  id: number;
  titulo: string;
  genero: string;
  ano: number;
  nota: number;
};

export default function Index() {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [carregando, setCarregando] = useState(true);

  const buscarFilmes = async () => {
    try {
      setCarregando(true);

      const resposta = await fetch(
        'http://localhost:3000/filmes'
      );

      if (!resposta.ok) {
        throw new Error('Erro ao buscar filmes');
      }

      const dados = await resposta.json();

      setFilmes(dados);
    } catch (erro) {
      console.error(erro);

      Alert.alert(
        'Erro',
        'Não foi possível conectar com a API.'
      );
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarFilmes();
  }, []);

  const renderFilme = ({ item }: { item: Filme }) => (
    <View style={styles.filme}>
      <Text style={styles.titulo}>
        {item.titulo}
      </Text>

      <Text style={styles.informacao}>
        Gênero: {item.genero}
      </Text>

      <Text style={styles.informacao}>
        Ano: {item.ano}
      </Text>

      <Text style={styles.informacao}>
        Nota: {item.nota}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.cabecalho}>
        Catálogo de Filmes
      </Text>

      {carregando ? (
        <View style={styles.carregando}>
          <ActivityIndicator size="large" />

          <Text>
            Carregando filmes...
          </Text>
        </View>
      ) : (
        <FlatList
          data={filmes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderFilme}
        />
      )}

      <TouchableOpacity
        style={styles.botao}
        onPress={buscarFilmes}
      >
        <Text style={styles.textoBotao}>
          Atualizar catálogo
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },

  cabecalho: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    
  },

  filme: {
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
  },

  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  informacao: {
    fontSize: 16,
    marginBottom: 4,
  },

  carregando: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },

  botao: {
    padding: 15,
    borderWidth: 1,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBotao: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});