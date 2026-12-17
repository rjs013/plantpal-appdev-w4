import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import ItemCard from '../components/ItemCard';

const plants = [
  { id: 1, name: 'Monstera', species: 'Monstera deliciosa', status: 'Water today', water: '7 days', light: 'Bright', humidity: 'Medium' },
  { id: 2, name: 'Snake Plant', species: 'Sansevieria trifasciata', status: 'Water in 3 days', water: '14 days', light: 'Low', humidity: 'Low' },
  { id: 3, name: 'Pothos', species: 'Epipremnum aureum', status: 'Water in 5 days', water: '7 days', light: 'Medium', humidity: 'Medium' },
  { id: 4, name: 'Peace Lily', species: 'Spathiphyllum wallisii', status: 'Water in 5 days', water: '5 days', light: 'Medium', humidity: 'High' },
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Plants</Text>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>MS</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Your plants</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {plants.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => navigation.navigate('Detail', { item })}
          >
            <ItemCard
              name={item.name}
              species={item.species}
              status={item.status}
            />
          </Pressable>
        ))}
      </ScrollView>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8F4',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A2E22',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E2EFE4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2D7D4F',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A2E22',
    marginBottom: 12,
  },
});