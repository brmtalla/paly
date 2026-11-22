import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import * as DocumentPicker from 'expo-document-picker';
import { format } from 'date-fns';
import { useTheme } from '../../src/theme/ThemeContext';
import { typography } from '../../src/theme/typography';
import { SPACING, LAYOUT, RADIUS } from '../../src/theme/spacing';
import { Button, Card } from '../../src/components/ui';
import { useAuthStore } from '../../src/stores/authStore';
import { useClassStore } from '../../src/stores/classStore';
import { useNoteStore } from '../../src/stores/noteStore';
import { useAsyncAction } from '../../src/hooks/useAsyncAction';
import { Ionicons } from '@expo/vector-icons';

/**
 * The first piece of material, collected during onboarding.
 *
 * Without this screen onboarding ends with a schedule and nothing else: Paly
 * holds none of the student's content, so nothing can ever be generated and the
 * home screen sits empty. Every real signup so far built a schedule, saw an
 * empty app and never came back. This is the step that gives the rest of the
 * product something to work on, and it sits after `schedule` because a class
 * has to exist before there is anywhere to put a file.
 */
export default function MaterialScreen() {
  const { colors } = useTheme();
  const { profile, updateProfile } = useAuthStore();
  const { classes } = useClassStore();
  const { createNote, uploadFile } = useNoteStore();

  const [selectedClassId, setSelectedClassId] = useState<string | null>(classes[0]?.id ?? null);
  const [noteText, setNoteText] = useState('');
  const [addedFileName, setAddedFileName] = useState<string | null>(null);

  const sessionDate = () => format(new Date(), 'yyyy-MM-dd');

  /**
   * `auto_synthesize` is false by default, which means an upload is only text
   * extracted and the student has to find a Synthesize button to get anything
   * out of it. For someone who has been using the app for ten minutes that is
   * indistinguishable from the app doing nothing, so adding material here turns
   * it on. The copy below says so rather than changing a preference silently.
   */
  const ensureAutoSynthesize = async () => {
    if (!profile?.auto_synthesize) {
      await updateProfile({ auto_synthesize: true });
    }
  };

  const [handlePickFile, isUploading] = useAsyncAction(async () => {
    if (!selectedClassId || !profile?.id) return;

    const result = await DocumentPicker.getDocumentAsync({
      type: [
        'application/pdf',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ],
      copyToCacheDirectory: true,
    });

    if (result.canceled || !result.assets?.length) return;
    const asset = result.assets[0];

    try {
      await ensureAutoSynthesize();
      await uploadFile(null, selectedClassId, profile.id, sessionDate(), asset.uri, asset.name);
      setAddedFileName(asset.name);
    } catch (error) {
      console.error('Onboarding upload failed:', error);
      Alert.alert('Upload failed', 'That file could not be uploaded. Try another one, or skip.');
    }
  });

  const [handleContinue, isFinishing] = useAsyncAction(async () => {
    const trimmed = noteText.trim();

    if (trimmed && selectedClassId && profile?.id) {
      try {
        await ensureAutoSynthesize();
        await createNote({
          class_id: selectedClassId,
          user_id: profile.id,
          title: `Notes - ${format(new Date(), 'MMM d, yyyy')}`,
          content: trimmed,
          session_date: sessionDate(),
        });
      } catch (error) {
        console.error('Onboarding note failed:', error);
        Alert.alert('Could not save', 'That note could not be saved. You can add it later.');
        return;
      }
    }

    router.push('/(onboarding)/complete');
  });

  const hasMaterial = !!addedFileName || noteText.trim().length > 0;
  const canAdd = !!selectedClassId;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView style={styles.safeArea}>
        <Animated.View entering={FadeInDown.delay(100).duration(400)} style={styles.progress}>
          <View style={[styles.progressBar, { backgroundColor: colors.backgroundTertiary }]}>
            <View style={[styles.progressFill, { backgroundColor: colors.card, width: '100%' }]} />
          </View>
          <Text style={[typography.labelSmall, { color: colors.textSecondary }]}>6 OF 6</Text>
        </Animated.View>

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Animated.View
              entering={FadeInDown.delay(200).duration(600).springify()}
              style={styles.header}
            >
              <Text style={[typography.displaySmall, { color: colors.text }]}>
                Add something to study
              </Text>
              <Text
                style={[
                  typography.bodyLarge,
                  { color: colors.textSecondary, marginTop: SPACING.md },
                ]}
              >
                {profile?.assistant_name || 'Paly'} needs your material before she can make
                anything. One lecture is enough to start.
              </Text>
            </Animated.View>

            {classes.length > 1 && (
              <Animated.View entering={FadeInUp.delay(300).duration(600).springify()}>
                <Text
                  style={[
                    typography.labelMedium,
                    { color: colors.textSecondary, marginBottom: SPACING.sm },
                  ]}
                >
                  WHICH CLASS?
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.chipRow}
                >
                  {classes.map((classData) => {
                    const selected = classData.id === selectedClassId;
                    return (
                      <TouchableOpacity
                        key={classData.id}
                        accessibilityRole="radio"
                        accessibilityState={{ selected }}
                        accessibilityLabel={classData.name}
                        onPress={() => setSelectedClassId(classData.id)}
                        style={[
                          styles.chip,
                          {
                            backgroundColor: selected ? colors.card : colors.glassBackground,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            typography.labelMedium,
                            { color: selected ? colors.cardText : colors.text },
                          ]}
                        >
                          {classData.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </Animated.View>
            )}

            <Animated.View entering={FadeInUp.delay(400).duration(600).springify()}>
              <Card style={styles.optionCard}>
                {addedFileName ? (
                  <View style={styles.addedRow}>
                    <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                    <View style={styles.flex}>
                      <Text
                        style={[typography.titleSmall, { color: colors.cardText }]}
                        numberOfLines={1}
                      >
                        {addedFileName}
                      </Text>
                      <Text style={[typography.bodySmall, { color: colors.cardTextSecondary }]}>
                        Uploaded. {profile?.assistant_name || 'Paly'} is reading it now.
                      </Text>
                    </View>
                  </View>
                ) : (
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel="Upload lecture slides or a PDF"
                    accessibilityState={{ disabled: !canAdd || isUploading, busy: isUploading }}
                    onPress={handlePickFile}
                    disabled={!canAdd || isUploading}
                    style={styles.uploadRow}
                  >
                    <View style={[styles.uploadIcon, { backgroundColor: colors.accent }]}>
                      <Ionicons
                        name={isUploading ? 'hourglass-outline' : 'cloud-upload-outline'}
                        size={22}
                        color="#FFFFFF"
                      />
                    </View>
                    <View style={styles.flex}>
                      <Text style={[typography.titleSmall, { color: colors.cardText }]}>
                        {isUploading ? 'Uploading…' : 'Upload lecture slides'}
                      </Text>
                      <Text style={[typography.bodySmall, { color: colors.cardTextSecondary }]}>
                        PDF, PowerPoint or Word
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={colors.cardTextMuted} />
                  </TouchableOpacity>
                )}
              </Card>
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(500).duration(600).springify()}>
              <Text
                style={[
                  typography.labelMedium,
                  { color: colors.textSecondary, marginBottom: SPACING.sm },
                ]}
              >
                OR TYPE WHAT YOU REMEMBER
              </Text>
              <TextInput
                value={noteText}
                onChangeText={setNoteText}
                placeholder="Today we covered supply and demand curves, elasticity…"
                placeholderTextColor={colors.cardTextMuted}
                multiline
                textAlignVertical="top"
                accessibilityLabel="Type your notes"
                style={[
                  styles.noteInput,
                  typography.bodyMedium,
                  { backgroundColor: colors.card, color: colors.cardText },
                ]}
              />
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(600).duration(600)}>
              <Text
                style={[
                  typography.bodySmall,
                  { color: colors.textMuted, marginTop: SPACING.md, textAlign: 'center' },
                ]}
              >
                Paly will turn this into study nuggets automatically. You can switch that off in
                Settings.
              </Text>
            </Animated.View>
          </ScrollView>

          <View style={styles.cta}>
            <Button
              variant="primary"
              size="lg"
              fullWidth
              loading={isFinishing}
              onPress={handleContinue}
            >
              {hasMaterial ? 'Continue' : 'Skip for now'}
            </Button>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
  },
  progress: {
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: SPACING.md,
    gap: SPACING.sm,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  scrollContent: {
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  header: {
    marginBottom: SPACING.xl,
  },
  chipRow: {
    gap: SPACING.sm,
    paddingBottom: SPACING.lg,
  },
  chip: {
    paddingHorizontal: SPACING.lg,
    minHeight: LAYOUT.minTouchTarget,
    justifyContent: 'center',
    borderRadius: RADIUS.lg,
  },
  optionCard: {
    marginBottom: SPACING.xl,
  },
  uploadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    minHeight: LAYOUT.minTouchTarget,
  },
  addedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    minHeight: LAYOUT.minTouchTarget,
  },
  uploadIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noteInput: {
    minHeight: 120,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
  },
  cta: {
    paddingHorizontal: LAYOUT.screenPadding,
    paddingBottom: SPACING.lg,
    paddingTop: SPACING.sm,
  },
});
