import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { ecotypes, type Ecotype } from './src/data/ecotypes';
import { searchEcotypes } from './src/lib/search';

const colors = {
  background: '#07182A',
  card: '#102A43',
  border: '#1F4160',
  text: '#F2F6FA',
  muted: '#9FB3C8',
  accent: '#7FD1E8',
};

export default function App() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const results = useMemo(() => searchEcotypes(ecotypes, query), [query]);
  const selected = ecotypes.find((e) => e.id === selectedId) ?? null;

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      {selected ? (
        <EcotypeDetail ecotype={selected} onBack={() => setSelectedId(null)} />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          contentInsetAdjustmentBehavior="automatic"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View>
              <Text style={styles.title}>Orca Field Guide</Text>
              <Text style={styles.subtitle}>
                One species, many ways of life. Tap an ecotype to learn how it lives.
              </Text>
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search by name, region or diet"
                placeholderTextColor={colors.muted}
                autoCorrect={false}
                clearButtonMode="while-editing"
                accessibilityLabel="Search ecotypes"
                style={styles.search}
              />
            </View>
          }
          ListEmptyComponent={<Text style={styles.empty}>No ecotypes match that search.</Text>}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedId(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`${item.name}, ${item.region}`}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            >
              <Text style={styles.cardRegion}>{item.region.toUpperCase()}</Text>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardDiet}>{item.dietSummary}</Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

function EcotypeDetail({ ecotype, onBack }: { ecotype: Ecotype; onBack: () => void }) {
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
      <Pressable onPress={onBack} accessibilityRole="button" hitSlop={12}>
        <Text style={styles.back}>‹ All ecotypes</Text>
      </Pressable>
      <Text style={styles.cardRegion}>{ecotype.region.toUpperCase()}</Text>
      <Text style={styles.title}>{ecotype.name}</Text>
      {ecotype.alsoKnownAs.length > 0 && (
        <Text style={styles.subtitle}>Also known as {ecotype.alsoKnownAs.join(', ')}</Text>
      )}
      <Section heading="Where they live" body={ecotype.range} />
      <Section heading="What they eat" body={ecotype.diet} />
      <Section heading="How to recognize them" body={ecotype.identification} />
      <Section heading="How they behave" body={ecotype.behavior} />
    </ScrollView>
  );
}

function Section({ heading, body }: { heading: string; body: string }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionHeading}>{heading}</Text>
      <Text style={styles.sectionBody}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 48 },
  title: { color: colors.text, fontSize: 32, fontWeight: '700', marginBottom: 6 },
  subtitle: { color: colors.muted, fontSize: 16, lineHeight: 22, marginBottom: 16 },
  search: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 12,
    color: colors.text,
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  cardPressed: { opacity: 0.7 },
  cardRegion: { color: colors.accent, fontSize: 12, fontWeight: '600', letterSpacing: 1, marginBottom: 4 },
  cardName: { color: colors.text, fontSize: 20, fontWeight: '600', marginBottom: 2 },
  cardDiet: { color: colors.muted, fontSize: 15 },
  empty: { color: colors.muted, fontSize: 16, textAlign: 'center', marginTop: 24 },
  back: { color: colors.accent, fontSize: 16, fontWeight: '600', marginBottom: 20 },
  section: { marginTop: 20 },
  sectionHeading: { color: colors.accent, fontSize: 13, fontWeight: '600', letterSpacing: 0.5, marginBottom: 6 },
  sectionBody: { color: colors.text, fontSize: 17, lineHeight: 25 },
});
