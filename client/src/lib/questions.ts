export interface Option {
  text: string;
  value: string;
}

export interface Question {
  id: number;
  title: string;
  text: string;
  type: "quantitative" | "verbal";
  options: Option[];
  correctAnswer: string;
}

export const questions: Question[] = [
  // Quantitative Questions (5)
  {
    id: 1,
    title: "Quantitative Question 1",
    text: "If x² - 9 = 0, then x =",
    type: "quantitative",
    options: [
      { text: "-3 and 3", value: "A" },
      { text: "3 only", value: "B" },
      { text: "-3 only", value: "C" },
      { text: "0", value: "D" }
    ],
    correctAnswer: "A"
  },
  {
    id: 2,
    title: "Quantitative Question 2",
    text: "If a triangle has sides of length 3, 4, and 5, what is its area?",
    type: "quantitative",
    options: [
      { text: "6", value: "A" },
      { text: "10", value: "B" },
      { text: "12", value: "C" },
      { text: "15", value: "D" }
    ],
    correctAnswer: "A"
  },
  {
    id: 3,
    title: "Quantitative Question 3",
    text: "What is the value of (3⁴ × 3²) ÷ 3³?",
    type: "quantitative",
    options: [
      { text: "3", value: "A" },
      { text: "9", value: "B" },
      { text: "27", value: "C" },
      { text: "81", value: "D" }
    ],
    correctAnswer: "C"
  },
  {
    id: 4,
    title: "Quantitative Question 4",
    text: "If y = 2x + 3 and x = 4, what is the value of y?",
    type: "quantitative",
    options: [
      { text: "7", value: "A" },
      { text: "8", value: "B" },
      { text: "11", value: "C" },
      { text: "14", value: "D" }
    ],
    correctAnswer: "C"
  },
  {
    id: 5,
    title: "Quantitative Question 5",
    text: "A store is offering a 20% discount on all items. If an item originally costs $80, what is the final price after the discount?",
    type: "quantitative",
    options: [
      { text: "$60", value: "A" },
      { text: "$64", value: "B" },
      { text: "$68", value: "C" },
      { text: "$72", value: "D" }
    ],
    correctAnswer: "A"
  },
  
  // Verbal Questions (5)
  {
    id: 6,
    title: "Verbal Question 1",
    text: "Choose the word that best completes the sentence: The professor's lecture was so _______ that many students struggled to stay awake.",
    type: "verbal",
    options: [
      { text: "stimulating", value: "A" },
      { text: "soporific", value: "B" },
      { text: "engaging", value: "C" },
      { text: "controversial", value: "D" }
    ],
    correctAnswer: "B"
  },
  {
    id: 7,
    title: "Verbal Question 2",
    text: "Select the two words that best complete the sentence and produce sentences that are alike in meaning: The actor's _______ performance was so _______ that the audience gave a standing ovation.",
    type: "verbal",
    options: [
      { text: "compelling ... uninspired", value: "A" },
      { text: "lackluster ... magnificent", value: "B" },
      { text: "stellar ... captivating", value: "C" },
      { text: "unremarkable ... pedestrian", value: "D" }
    ],
    correctAnswer: "C"
  },
  {
    id: 8,
    title: "Verbal Question 3",
    text: "Choose the word or phrase that is most nearly opposite in meaning to the word 'ephemeral':",
    type: "verbal",
    options: [
      { text: "temporary", value: "A" },
      { text: "enduring", value: "B" },
      { text: "fleeting", value: "C" },
      { text: "transparent", value: "D" }
    ],
    correctAnswer: "B"
  },
  {
    id: 9,
    title: "Verbal Question 4",
    text: "Choose the word that, when inserted in the sentence, best fits the meaning: It is _______ for students to review their notes before an exam.",
    type: "verbal",
    options: [
      { text: "prudent", value: "A" },
      { text: "frivolous", value: "B" },
      { text: "negligent", value: "C" },
      { text: "redundant", value: "D" }
    ],
    correctAnswer: "A"
  },
  {
    id: 10,
    title: "Verbal Question 5",
    text: "Choose the meaning of the idiom: 'To beat around the bush'",
    type: "verbal",
    options: [
      { text: "To discuss a subject directly", value: "A" },
      { text: "To avoid the main topic", value: "B" },
      { text: "To search thoroughly", value: "C" },
      { text: "To create problems", value: "D" }
    ],
    correctAnswer: "B"
  }
];

// Calculate GRE score based on user answers
export function calculateScore(userAnswers: Record<string, string>): {
  quantitative: number;
  verbal: number;
  total: number;
} {
  let quantCorrect = 0;
  let verbalCorrect = 0;
  
  // Check answers against correct answers
  questions.forEach((question) => {
    const userAnswer = userAnswers[`question-${question.id}`];
    if (userAnswer === question.correctAnswer) {
      if (question.type === "quantitative") {
        quantCorrect++;
      } else {
        verbalCorrect++;
      }
    }
  });
  
  // Calculate scaled scores
  // GRE scoring is 130-170 for each section
  // We'll scale from 0-5 correct to 130-170 range
  const quantScore = Math.round(130 + (quantCorrect / 5) * 40);
  const verbalScore = Math.round(130 + (verbalCorrect / 5) * 40);
  const totalScore = quantScore + verbalScore;
  
  return {
    quantitative: quantScore,
    verbal: verbalScore,
    total: totalScore
  };
}
