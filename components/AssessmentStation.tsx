
import React, { useMemo } from 'react';
import Card from './Card';
import Button from './Button';
import { BadgeCheckIcon, StarIcon, CheckCircleIcon, AlertCircle, ClipboardCheckIcon, BookOpenIcon } from './icons';
import { QuizQuestion, UserAnswers, Article, MethodologyExample } from '../types';

interface AssessmentStationProps {
  score: number;
  total: number;
  questions: QuizQuestion[];
  userAnswers: UserAnswers;
  article: Article;
  methodologyExamples: MethodologyExample[];
  onRestart: () => void;
}

const AssessmentStation: React.FC<AssessmentStationProps> = ({ score, total, questions, userAnswers, article, methodologyExamples, onRestart }) => {
  const percentage = total > 0 ? (score / total) * 100 : 0;

  const assessment = useMemo(() => {
    if (percentage === 100) {
      return {
        title: "完美侦探！",
        message: "太棒了！你已经完全掌握了所有题型，简直是阅读理解大师！",
        badgeColor: "text-amber-400",
        badgeComponent: <StarIcon className="w-24 h-24" />,
      };
    } else if (percentage >= 80) {
      return {
        title: "资深侦探！",
        message: "非常出色！你对大多数题型都有深刻的理解，离完美只有一步之遥。",
        badgeColor: "text-blue-500",
        badgeComponent: <BadgeCheckIcon className="w-24 h-24" />,
      };
    } else if (percentage >= 60) {
      return {
        title: "见习侦探",
        message: "表现不错！你已经掌握了基础，在一些复杂题型上多加练习会更棒！",
        badgeColor: "text-green-500",
        badgeComponent: <BadgeCheckIcon className="w-24 h-24" />,
      };
    } else {
      return {
        title: "侦探新秀",
        message: "继续努力！每一次练习都是进步。回到题型破解室再复习一下吧！",
        badgeColor: "text-slate-400",
        badgeComponent: <BadgeCheckIcon className="w-24 h-24" />,
      };
    }
  }, [percentage]);

  // 判断每道题是否正确
  const checkAnswer = (question: QuizQuestion, index: number): boolean => {
    const userAnswer = userAnswers[index];
    const correctAnswer = question.answer;

    if (question.options) {
      // 选择题：精确匹配
      return userAnswer === correctAnswer;
    } else {
      // 问答题：简单启发式判断
      return userAnswer && userAnswer.trim().length > 5;
    }
  };

  // 根据题型找到对应的方法论
  const getMethodologyByType = (type: string): MethodologyExample | undefined => {
    return methodologyExamples.find(m => m.type === type);
  };

  return (
    <div className="space-y-6 p-4">
      {/* 成绩概览卡片 */}
      <Card>
        <div className="p-8 flex flex-col items-center justify-center text-center">
          <div className={`mb-4 ${assessment.badgeColor}`}>
            {assessment.badgeComponent}
          </div>
          <h2 className="text-3xl font-bold text-blue-800">{assessment.title}</h2>
          <p className="text-4xl font-bold text-orange-500 my-4">
            {score} / {total}
          </p>
          <p className="text-slate-600 max-w-md mb-4">{assessment.message}</p>
          <Button onClick={onRestart} size="large">
            开始新的侦探任务
          </Button>
        </div>
      </Card>

      {/* 答案详解 - 双栏布局 */}
      <Card>
        <div className="p-6 flex gap-6">
          {/* 左侧：文章原文 */}
          <div className="w-1/3 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <BookOpenIcon className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold text-blue-800">{article.title}</h3>
            </div>
            <div className="flex-1 bg-slate-50 rounded-lg p-4 border border-slate-200 overflow-y-auto max-h-[800px] sticky top-0">
              {article.paragraphs.map((para, i) => (
                <p key={i} className="mb-4 text-slate-700 leading-relaxed text-justify">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* 右侧：答案详解 */}
          <div className="w-2/3 flex flex-col">
            <h3 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-2">
              <ClipboardCheckIcon className="w-7 h-7 text-orange-500" />
              答案详解
            </h3>

            <div className="space-y-6 overflow-y-auto max-h-[800px]">
              {questions.map((question, index) => {
                const isCorrect = checkAnswer(question, index);
                const userAnswer = userAnswers[index] || '（未作答）';
                const methodology = getMethodologyByType(question.type);

                return (
                  <div
                    key={index}
                    className={`border-2 rounded-lg p-5 ${
                      isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'
                    }`}
                  >
                    {/* 题目标题 */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-lg text-slate-700">
                          第 {index + 1} 题
                        </span>
                        <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                          {question.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {isCorrect ? (
                          <>
                            <CheckCircleIcon className="w-6 h-6 text-green-600" />
                            <span className="text-green-700 font-bold">正确</span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-6 h-6 text-red-600" />
                            <span className="text-red-700 font-bold">错误</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* 问题 */}
                    <div className="mb-4">
                      <p className="font-semibold text-slate-800 mb-2">
                        📝 {question.question}
                      </p>
                    </div>

                    {/* 方法论指导 */}
                    {methodology && (
                      <div className="mb-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
                        <p className="text-sm font-bold text-purple-800 mb-2">🎯 题型方法论</p>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-semibold text-purple-700">核心要点：</span>
                            <span className="text-purple-900">{methodology.corePoints}</span>
                          </div>
                          <div>
                            <span className="font-semibold text-purple-700">答题模板：</span>
                            <span className="text-purple-900 italic">{methodology.template}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 用户答案 */}
                    <div className="mb-3 bg-white rounded-lg p-3 border border-slate-200">
                      <p className="text-sm font-semibold text-slate-600 mb-1">你的答案：</p>
                      <p className={`${isCorrect ? 'text-green-700' : 'text-red-700'} font-medium`}>
                        {userAnswer}
                      </p>
                    </div>

                    {/* 标准答案 */}
                    <div className="mb-3 bg-blue-50 rounded-lg p-3 border border-blue-200">
                      <p className="text-sm font-semibold text-blue-700 mb-1">✅ 标准答案：</p>
                      <p className="text-blue-900 font-medium leading-relaxed">
                        {question.answer}
                      </p>
                    </div>

                    {/* 解析（展示如何应用模板） */}
                    <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
                      <p className="text-sm font-semibold text-amber-700 mb-2">💡 答题思路与解析：</p>
                      <p className="text-amber-900 leading-relaxed">
                        {question.analysis}
                      </p>
                      {methodology && (
                        <div className="mt-3 pt-3 border-t border-amber-300">
                          <p className="text-xs font-semibold text-amber-700 mb-1">📚 如何应用模板：</p>
                          <p className="text-xs text-amber-800 leading-relaxed">
                            参考模板"{methodology.template}"，分析文章内容，提炼关键信息，组织答案语言，确保逻辑清晰、表达准确。
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AssessmentStation;
