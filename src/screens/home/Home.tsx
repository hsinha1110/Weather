import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  Image,
  FlatList,
  ScrollView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';
import ItemHourly from './components/ItemHourly';
import ItemCity from './components/ItemCity';
import Colors from '../../constants/Colors';
import InfoCard from './components/InfoCard';
const HomeScreen = () => {
  const [city, setCity] = useState<string>('');
  const [cityName, setCityName] = useState('');
  const [temp, setTemp] = useState('');
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [humidity, setHumidity] = useState('');
  const [speed, setSpeed] = useState('');
  const [date, setDate] = useState('');
  // const [recentSearch, setRecentSearch] = useState<string[]>([]);
  const [forecast, setForeCast] = useState<any>(null);
  const [visibility, setVisibility] = useState('');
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
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={styles.error}>{error}</Text>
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

      const formattedDate = currentDate.toLocaleDateString('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });

      const formattedTime = currentDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: false,
      });

      setDate(`${formattedDate} | ${formattedTime}`);
      setWeather(response.data);
      setCityName(response.data.name);
      setTemp(response.data.main.temp);
      setDate(`${formattedDate} | ${formattedTime}`);
      setHumidity(response.data.main.humidity);
      setVisibility(response.data.visibility);

      // setRecentSearch(prev => {
      //   const updated = prev.includes(response.data.name)
      //     ? prev
      //     : [response.data.name, ...prev];
      //   return updated.slice(0, 5);
      // });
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
    <LinearGradient
      colors={['#28247E', '#3c228b', '#441D58']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.content}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <TextInput
            value={city}
            onChangeText={setCity}
            style={styles.searchInput}
            returnKeyType="search"
            placeholder="Search City..."
            placeholderTextColor={Colors.white}
            onSubmitEditing={() => {
              getTodayApi(city);
              getWeeklyData(city);
            }}
          />

          <View style={styles.infoRow}>
            <InfoCard title="Humidity" value={`${humidity}%`} />

            <InfoCard
              title="Visibility"
              value={`${(Number(visibility) / 1000).toFixed(1)} km`}
            />
          </View>
          <View style={styles.weatherCard}>
            <Text style={styles.cityNameMain}>{cityName}</Text>

            {weather?.weather?.[0]?.icon && (
              <Image source={{ uri: imageUrl }} style={styles.weatherIcon} />
            )}

            <Text style={styles.temperature}>{Math.round(Number(temp))}°</Text>

            <Text style={styles.weatherCondition}>
              {weather?.weather?.[0]?.description}
            </Text>

            <Text style={styles.date}>{date}</Text>
          </View>

          <Text style={styles.sectionTitle}>Today</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={forecast?.forecast?.forecastday?.[0]?.hour ?? []}
            keyExtractor={item => item.time_epoch.toString()}
            renderItem={({ item }) => <ItemHourly item={item} />}
          />
          <Text style={styles.sectionTitle}>Other Cities</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={otherCitiesWeather}
            keyExtractor={item => item.location.name}
            renderItem={({ item }) => <ItemCity item={item} />}
          />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default HomeScreen;
