import type { Quiz } from "@/types";

export const quiz: Quiz = {
  id: "quiz-noivos",
  title: "Noivo ou Noiva",
  status: "idle",
  currentQuestionIndex: 0,
  questions: [
    { id: "q-01", question: "Quem é mais provável de chegar atrasado?", order: 1, points: 100, correctAnswer: null },
    { id: "q-02", question: "Quem cozinha melhor?", order: 2, points: 100, correctAnswer: null },
    { id: "q-03", question: "Quem chorou mais no pedido de casamento?", order: 3, points: 100, correctAnswer: null },
    { id: "q-04", question: "Quem gasta mais tempo se arrumando?", order: 4, points: 100, correctAnswer: null },
    { id: "q-05", question: "Quem pediu o primeiro beijo?", order: 5, points: 150, correctAnswer: null },
    { id: "q-06", question: "Quem é mais bagunceiro em casa?", order: 6, points: 100, correctAnswer: null },
    { id: "q-07", question: "Quem dirige melhor?", order: 7, points: 100, correctAnswer: null },
    { id: "q-08", question: "Quem escolheu o destino da lua de mel?", order: 8, points: 150, correctAnswer: null },
    { id: "q-09", question: "Quem fala mais ao telefone?", order: 9, points: 100, correctAnswer: null },
    { id: "q-10", question: "Quem vai dormir primeiro na festa?", order: 10, points: 200, correctAnswer: null },
  ],
};
