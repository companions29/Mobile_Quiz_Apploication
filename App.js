import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";


const questions = [
  { question: "What is the largest planet in our solar system?", options: ["Jupiter", "Earth", "Saturn", "Mars"], correctAnswer: "Jupiter" },
  { question: "Which language is primarily spoken in Brazil?", options: ["Portuguese", "Spanish", "English", "French"], correctAnswer: "Portuguese" },
  { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"], correctAnswer: "Mitochondria" },
  { question: "Which blood cells help fight infections?", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"], correctAnswer: "White blood cells" },
  { question: "What process do plants use to make food?", options: ["Photosynthesis", "Respiration", "Transpiration", "Fermentation"], correctAnswer: "Photosynthesis" },
  { question: "Which organ filters blood in the human body?", options: ["Heart", "Liver", "Kidney", "Lungs"], correctAnswer: "Kidney" },
  { question: "What does CPU stand for in computers?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Power Unit", "Control Processing Unit"], correctAnswer: "Central Processing Unit" },
  { question: "Which country hosted the 2016 Summer Olympics?", options: ["Brazil", "China", "UK", "Japan"], correctAnswer: "Brazil" },
  { question: "Who wrote the play 'Romeo and Juliet'?", options: ["William Shakespeare", "Charles Dickens", "Mark Twain", "Leo Tolstoy"], correctAnswer: "William Shakespeare" },
  { question: "Which company developed the iPhone?", options: ["Apple", "Samsung", "Google", "Microsoft"], correctAnswer: "Apple" },
];

const optionLabels = ["A", "B", "C", "D"];

export default function App() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState("");

  const current = questions[index];

  const selectAnswer = (option) => {
    setSelected(option);
    if (option === current.correctAnswer) {
      setScore(score + 1);
      setFeedback("Correct! 🎉");
    } else {
      setFeedback(`Incorrect! `);
    }
    setShowAnswer(true);
  };

  const next = () => {
    setSelected(null);
    setShowAnswer(false);
    setFeedback("");
    if (index + 1 < questions.length) setIndex(index + 1);
    else setFinished(true);
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setFinished(false);
    setSelected(null);
    setShowAnswer(false);
    setFeedback("");
  };

 if (finished) {
  const scoreColor = score > 5 ? "green" : "red"; // Green if >5, Red otherwise
  const message = score === questions.length 
    ? "Excellent! You did it all! 🎉" 
    : ""; // Special message for perfect score

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz Finished 🎉</Text>
      <Text style={[styles.score, { color: scoreColor }]}>
        Your Score: {score} / {questions.length}
      </Text>
      {message !== "" && <Text style={styles.perfectMessage}>{message}</Text>}
      <TouchableOpacity style={styles.button} onPress={restart}>
        <Text style={styles.buttonText}>Retake the Quiz</Text>
      </TouchableOpacity>
    </View>
  );
}

  return (
    <ScrollView contentContainerStyle={styles.container}>
  {/* Title for the quiz page */}
  {index === 0 && !showAnswer && (
    <Text style={styles.quizTitle}>Quiz Questions</Text>
  )}

  <Text style={styles.question}>Question {index + 1} of {questions.length}:</Text>
  <Text style={styles.questionText}>{current.question}</Text>

  {current.options.map((opt, i) => {
    let bg = "#eee";
    if (showAnswer) {
      if (opt === current.correctAnswer) bg = "green";
      else if (opt === selected) bg = "red";
    }
    return (
      <TouchableOpacity
        key={i}
        style={[styles.option, { backgroundColor: bg }]}
        onPress={() => selectAnswer(opt)}
        disabled={showAnswer} 
      >
        <Text style={styles.optionText}>{optionLabels[i]}. {opt}</Text>
      </TouchableOpacity>
    );
  })}

  {showAnswer && <Text style={styles.feedback}>{feedback}</Text>}

  {showAnswer && (
    <TouchableOpacity style={styles.button} onPress={next}>
      <Text style={styles.buttonText}>{index + 1 < questions.length ? "Next Question" : "See your Results"}</Text>
    </TouchableOpacity>
  )}
</ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 20 },
  question: { fontSize: 20, marginBottom: 10, fontWeight: "bold" },
  questionText: { fontSize: 22, marginBottom: 20 },
  option: { padding: 15, marginVertical: 8, borderRadius: 8 },
  optionText: { fontSize: 18 },
  feedback: { fontSize: 18, marginTop: 10, fontWeight: "bold", textAlign: "center" },
  button: { marginTop: 20, backgroundColor: "blue", padding: 15, borderRadius: 8 },
  buttonText: { color: "#fff", textAlign: "center", fontSize: 18 },
  title: { fontSize: 26, textAlign: "center", marginBottom: 20 },
  score: { fontSize: 22, textAlign: "center" },
  perfectMessage: { fontSize: 20, textAlign: "center", marginTop: 10, fontWeight: "bold", color: "orange" },
  quizTitle: {
  fontSize: 28,
  fontWeight: "bold",
  textAlign: "center",
  marginBottom: 20,
  color: "#2e86de" 
},
});