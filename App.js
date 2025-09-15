
import { StatusBar } from 'expo-status-bar';
import { Button, FlatList, Image, StyleSheet, Text, TextInput, View, ActivityIndicator } from 'react-native';
import { useState } from 'react';


export default function App() {
  const [keyword, setKeyword] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFetch = () => {
    setMeals([]); //tyhjentää edelliset
    setLoading(true);

    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${keyword}`)
      .then(response => {
        if (!response.ok)
          throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(data => { setMeals(data.meals) ?? [] })

      .catch(err => {
        console.error("Fetch error: ", err)
        setMeals([]);
      })

      .finally(() => setLoading(false));
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <TextInput
        style={styles.input}
        placeholder="ingredient"
        value={keyword}
        onChangeText={text => setKeyword(text)} />

      <Button title='Find' onPress={handleFetch} />

      {loading && <ActivityIndicator size="large" color="#0000ff" />}

      <FlatList
        style={{ marginTop: 20, width: '100%' }}
        data={meals}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.strMealThumb }} style={styles.thumb} />
            <Text style={styles.title}> {item.strMeal} </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 48,
    paddingHorizontal: 16,
    alignItems: 'center'
  },
  input: {
    width: '100%',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginBottom: 8
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#fafafa',
    padding: 8,
    borderRadius: 8
  },
  thumb: {
    width: 80,
    height: 80,
    marginRight: 12,
    borderRadius: 6
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1
  }
});






/*  Tee sovellus, joka hakee reseptejä raaka-aineen mukaan MealDB REST API:sta.
 https://www.themealdb.com/api.php. Sovellus näyttää listassa reseptin otsikon (title) ja kuvan (thumbnail).
 Esimerkki API kutsu, jolla haetaan tomaattia sisältävät reseptit (Tutustu API:n dokumentaation): 
https://www.themealdb.com/api/json/v1/1/filter.php?i=tomat */