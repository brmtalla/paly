import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../../src/theme/ThemeContext';
import { RESULT_SURFACES_LIGHT, TEXT_ON_SEMANTIC } from '../../../src/theme/colors';
import { typography } from '../../../src/theme/typography';
import { SPACING, LAYOUT, RADIUS, SHADOWS } from '../../../src/theme/spacing';
import { Card, Button, Background } from '../../../src/components/ui';
import { useStudyStore } from '../../../src/stores/studyStore';
import { useAsyncAction } from '../../../src/hooks/useAsyncAction';
import { useAuthStore } from '../../../src/stores/authStore';
import { QUIZ_PASS_THRESHOLD } from '../../../src/lib/constants';
import { QuizQuestion } from '../../../src/types/database';
import { Ionicons } from '@expo/vector-icons';

export default function QuizScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, colorScheme } = useTheme();
  const {
    synthesizedContent,
    fetchSynthesizedContent,
    awardPoints,
    startQuiz,
    answerQuestion,
    completeQuiz,
  } = useStudyStore();
  const { profile } = useAuthStore();
  const pointsAwarded = useRef(false);
  const quizStarted = useRef(false);
  // Cleared on every advance. `showResult` cannot do this job on its own:
  // it is state, so two taps in one frame both pass the check and
  // `answerQuestion` counts the question twice, skewing the stored score.
  const answerSubmitted = useRef(false);
  const isDark = colorScheme === 'dark';

  const content = synthesizedContent.find((c) => c.id === id);
  const questions = (content?.quiz_questions || []) as unknown as QuizQuestion[];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (content && profile?.id && !quizStarted.current && questions.length > 0) {
      quizStarted.current = true;
      startQuiz(content.class_id, profile.id, content.id).catch(console.error);
    }
  }, [content, profile?.id, questions.length, startQuiz]);

  const handleSelectAnswer = (optionIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(optionIndex);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null || answerSubmitted.current) return;
    answerSubmitted.current = true;

    const isCorrect = selectedAnswer === questions[currentIndex].correct_index;
    if (isCorrect) {
      setScore(score + 1);
    }
    answerQuestion(isCorrect);
    setShowResult(true);
  };

  const [handleNext, isAdvancing] = useAsyncAction(async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      answerSubmitted.current = false;
    } else {
      const finalScore = score + (selectedAnswer === questions[currentIndex].correct_index ? 1 : 0);
      const pct = finalScore / questions.length;

      // Points are claimed only after the attempt is persisted as complete —
      // the server verifies the stored score before paying out.
      const attemptId = await completeQuiz();
      if (pct >= QUIZ_PASS_THRESHOLD && attemptId && !pointsAwarded.current) {
        pointsAwarded.current = true;
        await awardPoints('quiz_pass', attemptId);
      }

      if (profile?.id) {
        fetchSynthesizedContent(profile.id);
      }
      setIsComplete(true);
    }
  });

  if (!content || questions.length === 0) {
    return (
      <Background>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.centered}>
            <Ionicons
              name="help-circle-outline"
              size={64}
              color={colorScheme === 'dark' ? colors.text : colors.cardTextMuted}
            />
            <Text style={[typography.titleMedium, { color: colors.text, marginTop: SPACING.lg }]}>
              No quiz questions available
            </Text>
            <Button variant="ghost" onPress={() => router.back()}>
              Go Back
            </Button>
          </View>
        </SafeAreaView>
      </Background>
    );
  }

  if (isComplete) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <Background>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.centered}>
            <Animated.View
              entering={FadeInUp.duration(600).springify()}
              style={[styles.scoreContainer, { backgroundColor: colors.card, ...SHADOWS.lg }]}
            >
              <Ionicons
                name={percentage >= 70 ? 'trophy' : 'ribbon'}
                size={64}
                color={percentage >= 70 ? colors.warning : colors.background}
              />
              <Text
                style={[
                  typography.displayMedium,
                  { color: colors.cardText, marginTop: SPACING.lg },
                ]}
              >
                {percentage}%
              </Text>
              <Text style={[typography.titleMedium, { color: colors.cardTextSecondary }]}>
                {score} / {questions.length} correct
              </Text>
              <Text
                style={[
                  typography.bodyMedium,
                  { color: colors.cardTextTertiary, marginTop: SPACING.md, textAlign: 'center' },
                ]}
              >
                {percentage >= 90
                  ? 'Excellent work!'
                  : percentage >= 70
                    ? 'Great job! Keep it up!'
                    : percentage >= 50
                      ? 'Good effort! Review and try again!'
                      : "Keep studying, you'll get there!"}
              </Text>
              {percentage >= 80 && (
                <Animated.View
                  entering={FadeInUp.delay(300).springify()}
                  style={styles.pointsEarned}
                >
                  <Ionicons name="star" size={18} color="#FFD700" />
                  <Text style={[typography.labelMedium, { color: '#FFD700', marginLeft: 6 }]}>
                    +10 Paly Points
                  </Text>
                </Animated.View>
              )}
            </Animated.View>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onPress={() => router.back()}
              style={{ marginTop: SPACING.xl }}
            >
              Done
            </Button>
          </View>
        </SafeAreaView>
      </Background>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <Background>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Close quiz"
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>

          <Text
            style={[typography.titleMedium, { color: colors.text, flex: 1, textAlign: 'center' }]}
          >
            Question {currentIndex + 1} / {questions.length}
          </Text>

          <View style={{ width: LAYOUT.minTouchTarget }} />
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.glassBackground }]}>
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: colors.card,
                  width: `${((currentIndex + 1) / questions.length) * 100}%`,
                },
              ]}
            />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Question */}
          <Card style={styles.questionCard}>
            <Text style={[typography.titleLarge, { color: colors.cardText }]}>
              {currentQuestion.question}
            </Text>
          </Card>

          {/* Options */}
          <View style={styles.options}>
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestion.correct_index;
              const isRevealedCorrect = showResult && isCorrect;
              const isWrongPick = showResult && isSelected && !isCorrect;

              // The row keeps a card surface in every state. Selecting used to
              // swap the background for the page accent, which made the row
              // melt into the page, and it filled the letter chip with
              // `colors.text` — white — behind a white letter, so the chip went
              // blank. State now rides on the ring, the chip and the icon.
              let surface = colors.card;
              let marker = 'transparent';
              let letterColor = colors.cardText;

              if (isRevealedCorrect) {
                surface = isDark ? colors.success + '33' : RESULT_SURFACES_LIGHT.success;
                marker = colors.success;
                letterColor = TEXT_ON_SEMANTIC;
              } else if (isWrongPick) {
                surface = isDark ? colors.error + '33' : RESULT_SURFACES_LIGHT.error;
                marker = colors.error;
                letterColor = TEXT_ON_SEMANTIC;
              } else if (isSelected) {
                // Selection is a ring plus a filled chip, inverted between the
                // themes: white on the deep accent page, deep accent on the
                // white card. Both directions are the one pairing the palette
                // is already tested to keep readable — `accent` here is the
                // deep shade, not the bright swatch, which white fails on.
                marker = isDark ? colors.white : colors.accent;
                letterColor = isDark ? colors.accent : colors.white;
              }

              const isMarked = marker !== 'transparent';

              return (
                <TouchableOpacity
                  key={index}
                  accessibilityRole="radio"
                  accessibilityLabel={`${String.fromCharCode(65 + index)}. ${option}`}
                  accessibilityState={{
                    selected: isSelected,
                    disabled: showResult,
                  }}
                  onPress={() => handleSelectAnswer(index)}
                  disabled={showResult}
                  style={[
                    styles.option,
                    {
                      backgroundColor: surface,
                      // Always 2px, so selecting a row does not nudge its
                      // contents. A transparent border still shows the row's
                      // own background through it.
                      borderColor: isMarked ? marker : 'transparent',
                      ...SHADOWS.sm,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.optionLetter,
                      { backgroundColor: isMarked ? marker : colors.cardSecondary },
                    ]}
                  >
                    <Text style={[typography.labelMedium, { color: letterColor }]}>
                      {String.fromCharCode(65 + index)}
                    </Text>
                  </View>
                  <Text style={[typography.bodyMedium, { color: colors.cardText, flex: 1 }]}>
                    {option}
                  </Text>
                  {isRevealedCorrect && (
                    <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                  )}
                  {isWrongPick && <Ionicons name="close-circle" size={24} color={colors.error} />}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Explanation */}
          {showResult && currentQuestion.explanation && (
            <Animated.View entering={FadeInDown.duration(400)}>
              <Card style={[styles.explanationCard, { backgroundColor: colors.glassBackground }]}>
                <View style={styles.explanationHeader}>
                  <Ionicons name="bulb-outline" size={20} color={colors.text} />
                  <Text
                    style={[typography.labelMedium, { color: colors.text, marginLeft: SPACING.sm }]}
                  >
                    Explanation
                  </Text>
                </View>
                <Text
                  style={[
                    typography.bodyMedium,
                    { color: colors.textSecondary, marginTop: SPACING.sm },
                  ]}
                >
                  {currentQuestion.explanation}
                </Text>
              </Card>
            </Animated.View>
          )}
        </ScrollView>

        {/* Action Button */}
        <View style={styles.actionContainer}>
          {!showResult ? (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={selectedAnswer === null}
              onPress={handleSubmit}
            >
              Submit Answer
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              loading={isAdvancing}
              onPress={handleNext}
            >
              {currentIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
            </Button>
          )}
        </View>
      </SafeAreaView>
    </Background>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: LAYOUT.screenPadding,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: LAYOUT.screenPadding,
    paddingVertical: SPACING.md,
  },
  backButton: {
    minWidth: LAYOUT.minTouchTarget,
    minHeight: LAYOUT.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    paddingHorizontal: LAYOUT.screenPadding,
    marginBottom: SPACING.lg,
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
    padding: LAYOUT.screenPadding,
    paddingBottom: SPACING.xl,
  },
  questionCard: {
    marginBottom: SPACING.xl,
  },
  options: {
    gap: SPACING.md,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: RADIUS.xl,
    borderWidth: 2,
    gap: SPACING.md,
  },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  explanationCard: {
    marginTop: SPACING.xl,
    borderWidth: 0,
  },
  explanationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionContainer: {
    paddingHorizontal: LAYOUT.screenPadding,
    paddingVertical: SPACING.lg,
  },
  scoreContainer: {
    padding: SPACING['2xl'],
    borderRadius: RADIUS['2xl'],
    alignItems: 'center',
    width: '100%',
  },
  pointsEarned: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    backgroundColor: '#FFD70015',
    borderRadius: RADIUS.lg,
  },
});
