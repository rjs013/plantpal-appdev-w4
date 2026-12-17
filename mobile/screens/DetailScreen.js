import { StyleSheet, Text, View } from 'react-native';

export default function DetailScreen({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.photoBox}>
        <Text style={styles.photoIcon}>🌿</Text>
      </View>

      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.species}>{item.species}</Text>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{item.water}</Text>
          <Text style={styles.statLabel}>Water</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{item.light}</Text>
          <Text style={styles.statLabel}>Light</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{item.humidity}</Text>
          <Text style={styles.statLabel}>Humidity</Text>
        </View>
      </View>

      <View style={styles.pill}>
        <Text style={styles.pillText}>💧 {item.status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8F4',
    padding: 20,
  },
  photoBox: {
    height: 140,
    borderRadius: 16,
    backgroundColor: '#E2EFE4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  photoIcon: {
    fontSize: 48,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A2E22',
  },
  species: {
    fontSize: 14,
    color: '#5F6F65',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E8E2',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A2E22',
  },
  statLabel: {
    fontSize: 12,
    color: '#5F6F65',
    marginTop: 2,
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: '#DDEBF8',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pillText: {
    fontSize: 13,
    color: '#2B6CB0',
    fontWeight: '600',
  },
});