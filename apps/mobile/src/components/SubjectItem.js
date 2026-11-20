import { Image, Pressable, StyleSheet, Text } from 'react-native'
import images from '../images'
import { colors } from '../theme'

export default function SubjectItem({ subject, active, onSelect }) {
  return (
    <Pressable style={styles.item} onPress={() => onSelect(subject.id)}>
      <Image
        source={images[subject.image]}
        style={[styles.logo, active && styles.logoActive]}
        resizeMode="contain"
      />
      <Text style={[styles.name, active && styles.nameActive]}>{subject.subject}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  item: { alignItems: 'center', width: 84, marginHorizontal: 6, marginBottom: 12 },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 36,
    padding: 10,
    backgroundColor: '#f4f5f9',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  logoActive: { borderColor: colors.orange },
  name: { marginTop: 6, fontSize: 13, fontWeight: '600', color: colors.muted },
  nameActive: { color: colors.orange },
})
