import { useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native'
import { objects, subjects } from '@fpt/shared'
import ObjectItem from './src/components/ObjectItem'
import SubjectItem from './src/components/SubjectItem'
import images from './src/images'
import { colors } from './src/theme'

export default function App() {
  const [selectedId, setSelectedId] = useState(subjects[0].id)
  const selected = subjects.find((s) => s.id === selectedId)

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoDot} />
        <Text style={styles.logoText}>FPT Aptech</Text>
      </View>

      {/* Body */}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>HỌC LẬP TRÌNH{'\n'}HỌC APTECH{'\n'}HỌC TẠI FPT</Text>
          <Image source={images['image/banner.png']} style={styles.bannerImg} />
        </View>

        <Text style={styles.sectionTitle}>SHOULD WHO LEARN PROGRAMING IN FPT APTECH?</Text>
        {objects.map((object) => (
          <ObjectItem key={object.id} object={object} />
        ))}

        <Text style={styles.sectionTitle}>WHAT IS THE COURSE PROGRAM?</Text>
        <View style={styles.subjectRow}>
          {subjects.map((subject) => (
            <SubjectItem
              key={subject.id}
              subject={subject}
              active={subject.id === selectedId}
              onSelect={setSelectedId}
            />
          ))}
        </View>
        <Text style={styles.subjectDesc}>{selected.description}</Text>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>No 8 - Ton That Thuy - My Dinh, Nam Tu Liem, Ha Noi</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logoDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderTopRightRadius: 2,
    transform: [{ rotate: '-45deg' }],
    backgroundColor: '#f7941d',
    marginRight: 8,
  },
  logoText: { fontSize: 20, fontWeight: '700', color: colors.text },
  content: { padding: 16 },
  banner: {
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#f37021',
    padding: 16,
  },
  bannerTitle: { color: '#fff', fontSize: 26, fontWeight: '800', marginBottom: 12 },
  bannerImg: { width: '100%', height: 150, borderRadius: 8 },
  sectionTitle: {
    marginTop: 28,
    marginBottom: 16,
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.text,
  },
  subjectRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  subjectDesc: { marginTop: 8, fontSize: 14, lineHeight: 21, color: colors.text },
  footer: {
    marginTop: 28,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: '#fafbfc',
  },
  footerText: { fontSize: 13, color: colors.muted, textAlign: 'center' },
})
