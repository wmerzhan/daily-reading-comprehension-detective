import React, { useState, useMemo, useEffect } from 'react';
import { GeneratedContent, UserAnswers } from './types';
import BeginnerTraining from './components/BeginnerTraining';
import MethodologyRoom from './components/MethodologyRoom';
import QuizZone from './components/QuizZone';
import AssessmentStation from './components/AssessmentStation';
import { loadContent, getLastValidationResult } from './services/localService';
import { DetectiveIcon, LoadingIcon } from './components/icons';
import { ErrorMessage } from './components/ErrorMessage';
import { ValidationResult } from './services/validator';

type View = 'welcome' | 'training' | 'methodology' | 'quiz' | 'assessment';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('welcome');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  // 应用启动时自动加载内容
  useEffect(() => {
    const initContent = async () => {
      try {
        setIsLoading(true);
        const content = await loadContent();
        setGeneratedContent(content);
        setError(null);

        // 检查是否有验证错误
        const lastValidation = getLastValidationResult();
        setValidationResult(lastValidation);
      } catch (err) {
        setError(err instanceof Error ? err.message : '加载内容失败');
      } finally {
        setIsLoading(false);
      }
    };

    initContent();
  }, []);
  
  const handleQuizSubmit = (finalAnswers: UserAnswers) => {
    setUserAnswers(finalAnswers);
    setCurrentView('assessment');
  };

  const calculateScore = useMemo(() => {
    if (!generatedContent) return 0;
    return generatedContent.quizQuestions.reduce((score, question, index) => {
        const userAnswer = userAnswers[index];
        const correctAnswer = question.answer;
        
        if (question.options) { // Multiple choice
            if (userAnswer === correctAnswer) {
                return score + 1;
            }
        } else { // Open-ended, simple check for now
            if (userAnswer && userAnswer.trim().length > 5) { // Heuristic for a reasonable attempt
                return score + 1;
            }
        }
        return score;
    }, 0);
}, [userAnswers, generatedContent]);

  const restart = () => {
    setCurrentView('welcome');
    setUserAnswers({});
    setError(null);
  };

  const startLearning = () => {
    if (generatedContent) {
      setCurrentView('training');
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center p-8 flex flex-col items-center justify-center h-full">
            <LoadingIcon className="w-16 h-16 animate-spin text-orange-500" />
            <p className="mt-4 text-lg font-semibold text-blue-800">正在加载学习内容...</p>
        </div>
      );
    }

    if (error) {
        return (
            <div className="text-center p-8 flex flex-col items-center justify-center h-full">
                <p className="text-red-600 font-bold">出错了: {error}</p>
                <button onClick={() => window.location.reload()} className="mt-4 px-6 py-2 bg-orange-500 text-white font-bold rounded-lg shadow hover:bg-orange-600 transition-colors">
                    刷新页面
                </button>
            </div>
        );
    }

    switch (currentView) {
      case 'welcome':
        return (
          <div className="flex flex-col items-center justify-center text-center p-8">
            <DetectiveIcon className="w-24 h-24 text-blue-500 mb-4"/>
            <h1 className="text-3xl font-bold text-blue-800">小侦探阅读理解工坊</h1>
            <p className="text-slate-600 mt-2 mb-4 max-w-prose">欢迎来到阅读理解训练营！</p>

            {/* 显示验证错误信息 */}
            {validationResult && !validationResult.valid && (
              <div className="w-full max-w-2xl mb-6">
                <ErrorMessage
                  validationResult={validationResult}
                  onDismiss={() => setValidationResult(null)}
                />
              </div>
            )}

            {generatedContent && (
              <div className="bg-gradient-to-r from-blue-50 to-orange-50 border-2 border-blue-200 rounded-lg p-6 mb-6 max-w-md">
                <h2 className="text-xl font-bold text-blue-800 mb-3">📖 当前文章</h2>
                <p className="text-2xl font-bold text-orange-600 mb-4">{generatedContent.article.title}</p>
                <div className="bg-white/80 rounded-lg p-4 mb-4 text-left text-sm">
                  <p className="font-semibold text-blue-700 mb-2">学习内容包括：</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    <li>新手训练：关键线索识别</li>
                    <li>方法论指导：10种题型详解</li>
                    <li>互动测验：{generatedContent.quizQuestions.length} 道题目</li>
                    <li>成绩评估与分析</li>
                  </ul>
                </div>
                <button
                  onClick={startLearning}
                  className="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-lg shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105"
                >
                  开始学习 →
                </button>
              </div>
            )}

            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 max-w-md text-sm text-left">
              <p className="font-semibold text-blue-800 mb-2">💡 使用说明：</p>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                <li>内容由 Claude Code 实时生成</li>
                <li>需要新文章时，将图片发给 Claude</li>
                <li>Claude 更新后刷新页面即可</li>
              </ul>
            </div>
          </div>
        );
      case 'training':
        return generatedContent && <BeginnerTraining data={generatedContent.beginnerTraining} article={generatedContent.article} onComplete={() => setCurrentView('methodology')} />;
      case 'methodology':
        return generatedContent && <MethodologyRoom examples={generatedContent.methodologyExamples} onComplete={() => setCurrentView('quiz')} />;
      case 'quiz':
        return generatedContent && <QuizZone article={generatedContent.article} questions={generatedContent.quizQuestions} onSubmit={handleQuizSubmit} />;
      case 'assessment':
        return generatedContent && <AssessmentStation score={calculateScore} total={generatedContent.quizQuestions.length} questions={generatedContent.quizQuestions} userAnswers={userAnswers} article={generatedContent.article} methodologyExamples={generatedContent.methodologyExamples} onRestart={restart} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-blue-100/50 font-sans flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-blue-200">
            <div className="min-h-[80vh] flex flex-col">
                {renderContent()}
            </div>
        </div>
    </div>
  );
};

export default App;