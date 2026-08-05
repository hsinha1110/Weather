import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  Image,
  FlatList,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

const App = () => {
  const [city, setCity] = useState<string>('');
  const [cityName, setCityName] = useState('');
  const [temp, setTemp] = useState('');
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [date, setDate] = useState('');
  const [recentSearch, setRecentSearch] = useState<string[]>([]);
  const [forecast, setForeCast] = useState<any>(null);
  const icon = weather?.weather?.[0]?.icon;
  const otherCities = ['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai'];
  const [otherCitiesWeather, setOtherCitiesWeather] = useState<any[]>([]);
  const API_KEY = 'a689151d080f86583bf3c8afd9485ec6';
  const WHEATHER_API_KEY = '1989763d680b497f97742253260508';

  let imageUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  useEffect(() => {
    const defaultCity = 'Indore';

    setCity(defaultCity);
    getTodayApi(defaultCity);
    getWeeklyData(defaultCity);
    getOtherCitiesData();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="red" />
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <Text style={{ color: 'red' }}>{error}</Text>
      </View>
    );
  }
  const getTodayApi = async (selectedCity = city) => {
    if (!selectedCity.trim()) return;

    try {
      setLoading(true);
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&appid=${API_KEY}&units=metric`,
      );

      const currentDate = new Date(response.data.dt * 1000);

      setWeather(response.data);
      setCityName(response.data.name);
      setTemp(response.data.main.temp);
      setDate(currentDate.toLocaleDateString());

      setRecentSearch(prev => {
        const updated = prev.includes(response.data.name)
          ? prev
          : [response.data.name, ...prev];

        return updated.slice(0, 5);
      });
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getWeeklyData = async (selectedCity = city) => {
    try {
      if (!selectedCity.trim()) return;

      const response = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json?key=${WHEATHER_API_KEY}&q=${selectedCity}&days=7`,
      );

      const data = response.data;
      setForeCast(data);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    }
  };

  const getOtherCitiesData = async () => {
    try {
      const data = [];

      for (const city of otherCities) {
        const response = await axios.get(
          `https://api.weatherapi.com/v1/current.json?key=${WHEATHER_API_KEY}&q=${city}`,
        );

        console.log('City:', response.data.location.name);
        console.log('Temperature:', response.data.current.temp_c);
        console.log('Weather:', response.data.current.condition.text);
        console.log('Image:', `https:${response.data.current.condition.icon}`);

        data.push(response.data);
      }

      setOtherCitiesWeather(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ paddingHorizontal: 20, paddingVertical: 80 }}>
        <TextInput
          value={city}
          onChangeText={setCity}
          style={{
            borderWidth: 1,
            borderColor: 'grey',
            width: '100%',
            padding: 18,
            borderRadius: 10,
            fontSize: 18,
          }}
          returnKeyType="search"
          onSubmitEditing={() => {
            getTodayApi(city);
            getWeeklyData(city);
          }}
          placeholder="Search City ...."
          placeholderTextColor={'black'}
        />
        <FlatList
          horizontal
          data={recentSearch}
          keyExtractor={item => item}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View
              style={{
                backgroundColor: '#E5E5E5',
                paddingHorizontal: 15,
                paddingVertical: 8,
                borderRadius: 20,
                marginRight: 10,
              }}
            >
              <Text>{item}</Text>
            </View>
          )}
        />
        <Text>{cityName}</Text>
        <Text>{temp}°</Text>

        {weather?.weather?.[0]?.icon && (
          <Image
            source={{
              uri: imageUrl,
            }}
            style={{ width: 120, height: 120 }}
          />
        )}
        <Text>{date}</Text>
        <Text>Today</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={forecast?.forecast?.forecastday?.[0]?.hour ?? []}
          keyExtractor={item => item.time_epoch.toString()}
          renderItem={({ item }) => (
            <View
              style={{
                alignItems: 'center',
                marginRight: 15,
              }}
            >
              <Text>{item.time.split(' ')[1]}</Text>

              <Image
                source={{ uri: `https:${item.condition.icon}` }}
                style={{ width: 50, height: 50 }}
              />

              <Text>{item.temp_c}°C</Text>
              <Text>{item.condition.text}</Text>
            </View>
          )}
        />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={otherCitiesWeather}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => {
            console.log(item, 'Other City Item');

            return (
              <View style={{ padding: 10 }}>
                <Text>{item.location.name}</Text>
                <Text>{item.current.temp_c}°</Text>
                <Image
                  source={{ uri: `https:${item.current.condition.icon}` }}
                  style={{ width: 100, height: 100 }}
                />
              </View>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default App;
