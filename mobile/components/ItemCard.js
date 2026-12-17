import { StyleSheet, Text, View } from 'react-native';

export default function ItemCard({ name, species, status }) {
  return (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <Text style={styles.icon}>🌿</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.species}>{species}</Text>
        <View style={styles.pill}>
          <Text style={styles.pillText}>💧 {status}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E8E2',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#E2EFE4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  icon: {
    fontSize: 24,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A2E22',
  },
  species: {
    fontSize: 12,
    color: '#5F6F65',
    marginBottom: 6,
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: '#DDEBF8',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  pillText: {
    fontSize: 11,
    color: '#2B6CB0',
    fontWeight: '600',
  },
});