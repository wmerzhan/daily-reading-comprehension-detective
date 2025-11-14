
import React, { useState } from 'react';
import { Article, QuizQuestion, UserAnswers } from '../types';
import Card from './Card';
import Button from './Button';
import { ClipboardCheckIcon, ChevronLeftIcon, ChevronRightIcon } from './icons';

interface QuizZoneProps {
  article: Article;
  questions: QuizQuestion[];
  onSubmit: (answers: UserAnswers) => void;
}

const QuizZone: React.FC<QuizZoneProps> = ({ article, questions, onSubmit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});

  const handleAnswerChange = (answer: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestionIndex]: answer }));
  };

  const currentQuestion = questions[currentQuestionIndex];

  const goToNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    // Optional: add a confirmation dialog
    onSubmit(answers);
  };
  
  const allQuestionsAnswered = Object.keys(answers).length === questions.length;

  return (
    <Card>
      <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8 h-full">
        {/* Article Panel */}
        <div className="md:w-1/2 flex flex-col">
          <h3 className="text-xl font-bold text-blue-800 mb-2 text-center">{article.title}</h3>
          <div className="flex-grow bg-slate-50 p-4 rounded-lg border border-slate-200 overflow-y-auto max-h-[65vh]">
            {article.paragraphs.map((p, i) => (
              <p key={i} className="mb-4 text-slate-700 leading-relaxed text-justify">{p}</p>
            ))}
          </div>
        </div>

        {/* Quiz Panel */}
        <div className="md:w-1/2 flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <ClipboardCheckIcon className="w-8 h-8 text-orange-500" />
            <div>
              <h2 className="text-2xl font-bold text-blue-800">案例实战区</h2>
              <p className="text-slate-600">检验学习成果的时候到了！</p>
            </div>
          </div>

          <div className="flex-grow bg-blue-50 p-4 rounded-lg border border-blue-200 flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-semibold bg-blue-200 text-blue-800 px-3 py-1 rounded-full">
                        题目类型: {currentQuestion.type}
                    </span>
                    <span className="text-sm font-bold text-slate-600">
                        {currentQuestionIndex + 1} / {questions.length}
                    </span>
                </div>
                <p className="font-semibold text-slate-800 mb-4">{currentQuestion.question}</p>
                
                {/* Answer Area */}
                <div className="space-y-3">
                    {currentQuestion.options ? (
                        currentQuestion.options.map((option, i) => (
                            <label key={i} className="flex items-center p-3 bg-white rounded-lg border-2 border-slate-200 cursor-pointer hover:border-orange-400 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50 transition-all">
                                <input
                                    type="radio"
                                    name={`question-${currentQuestionIndex}`}
                                    value={option}
                                    checked={answers[currentQuestionIndex] === option}
                                    onChange={(e) => handleAnswerChange(e.target.value)}
                                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300"
                                />
                                <span className="ml-3 text-slate-700">{option}</span>
                            </label>
                        ))
                    ) : (
                        <textarea
                            value={answers[currentQuestionIndex] || ''}
                            onChange={(e) => handleAnswerChange(e.target.value)}
                            rows={5}
                            placeholder="请在此输入你的答案..."
                            className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                        />
                    )}
                </div>
            </div>

            <div className="mt-6">
                <div className="flex justify-between items-center">
                    <Button onClick={goToPrev} disabled={currentQuestionIndex === 0} variant="secondary">
                        <ChevronLeftIcon className="w-5 h-5 mr-1" />
                        上一题
                    </Button>
                    {currentQuestionIndex === questions.length - 1 ? (
                        <Button onClick={handleSubmit} disabled={!allQuestionsAnswered}>
                            {allQuestionsAnswered ? '完成考核' : '请答完所有题'}
                        </Button>
                    ) : (
                        <Button onClick={goToNext} disabled={currentQuestionIndex === questions.length - 1}>
                            下一题
                            <ChevronRightIcon className="w-5 h-5 ml-1" />
                        </Button>
                    )}
                </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default QuizZone;
