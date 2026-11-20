import { Image, StyleSheet, Text, View } from 'react-native'
import images from '../images'
import { colors } from '../theme'

export default function ObjectItem({ object }) {
  return (
    <View style={styles.card}>
      <Image source={images[object.image]} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title}>{object.title.toUpperCase()}</Text>
        <Text style={styles.desc}>{object.description}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  image: { width: '100%', height: 180 },
  body: { padding: 14, alignItems: 'center' },
  title: { color: colors.blue, fontSize: 18, fontWeight: '700', marginBottom: 6 },
  desc: { fontSize: 13, fontWeight: '600', textAlign: 'center', color: colors.text },
})
