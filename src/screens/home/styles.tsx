import { StyleSheet } from 'react-native';
import Colors from '../../constants/Colors';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },

  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 20,
  },

  searchContainer: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 20,
    paddingHorizontal: 18,
    marginBottom: 25,
  },

  input: {
    height: 55,
    color: '#fff',
    fontSize: 18,
  },

  weatherCard: {
    backgroundColor: 'rgba(255,255,255,0.20)',
    borderRadius: 30,
    padding: 25,
    alignItems: 'center',
    marginTop: 20,
  },

  city: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
  },

  condition: {
    color: '#fff',
    fontSize: 22,
    marginTop: 5,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },

  infoCard: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.20)',
    borderRadius: 20,
    padding: 18,
  },

  infoTitle: {
    color: '#fff',
    fontSize: 15,
  },

  infoValue: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 8,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
    marginVertical: 10,
  },

  hourlyCard: {
    width: 95,
    padding: 12,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    marginRight: 15,
  },

  hourlyTime: {
    color: Colors.white,
    fontWeight: '600',
    marginBottom: 5,
  },

  hourlyIcon: {
    width: 55,
    height: 55,
    resizeMode: 'contain',
  },

  hourlyTemp: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },

  cityCard: {
    width: 150,
    padding: 15,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.20)',
    alignItems: 'center',
    marginRight: 15,
  },

  cityCardName: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },

  cityCardIcon: {
    width: 65,
    height: 65,
    marginVertical: 8,
    resizeMode: 'contain',
  },

  cityCardTemp: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },

  cityCardCondition: {
    color: Colors.white,
    textAlign: 'center',
    fontSize: 14,
    marginTop: 5,
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    backgroundColor: 'rgba(255,255,255,0.15)',
    width: '100%',
    paddingHorizontal: 18,
    height: 55,
    borderRadius: 15,
    fontSize: 18,
    color: Colors.white,
  },

  cityName: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },

  cityIcon: {
    width: 65,
    height: 65,
    resizeMode: 'contain',
    marginVertical: 8,
  },

  cityTemp: {
    color: Colors.white,
    fontSize: 28,
    fontWeight: 'bold',
  },

  cityCondition: {
    color: Colors.white,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },

  weatherContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },

  weatherIcon: {
    width: 130,
    height: 130,
    resizeMode: 'contain',
  },

  temperature: {
    color: Colors.white,
    fontSize: 55,
    fontWeight: '700',
    marginBottom: 20,
  },

  weatherCondition: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: '600',
  },

  date: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    marginTop: 8,
    fontWeight: '500',
  },
  cityNameMain: {
    color: Colors.white,
    fontSize: 28,
    fontWeight: '700',
    marginTop: 10,
  },
});

export default styles;
