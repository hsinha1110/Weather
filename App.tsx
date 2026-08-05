import { View, Text, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

const App = () => {
  const [city, setCity] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const API_KEY = 'a689151d080f86583bf3c8afd9485ec6';
  const getTodayApi = async () => {
    try {
      if (!city.trim()) return;
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );
      const data = await response.data();
      console.log(data, '...........api data');
    } catch (error) {
    } finally {
    }
  };
  useEffect(() => {
    getTodayApi();
  }, []);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ paddingHorizontal: 20 }}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          style={{
            borderWidth: 1,
            borderColor: 'grey',
            width: '100%',
            padding: 18,
            borderRadius: 10,
            fontSize: 18,
          }}
          placeholder="Search City ...."
          placeholderTextColor={'black'}
        />
      </View>
    </SafeAreaView>
  );
};

export default App;
