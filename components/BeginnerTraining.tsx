
import React, { useState, useMemo } from 'react';
import { BeginnerTrainingData, Article } from '../types';
import Card from './Card';
import Button from './Button';
import { LightbulbIcon, CheckCircleIcon, BookOpenIcon, AlertCircle } from './icons';

interface BeginnerTrainingProps {
  data: BeginnerTrainingData;
  article: Article;
  onComplete: () => void;
}

const BeginnerTraining: React.FC<BeginnerTrainingProps> = ({ data, article, onComplete }) => {
  const [foundClues, setFoundClues] = useState<Set<string>>(new Set());
  const [wrongAttempts, setWrongAttempts] = useState<string[]>([]);
  const [lastClickedWord, setLastClickedWord] = useState<string | null>(null);

  // 将段落分割成可点击的词语
  const paragraphWords = useMemo(() => {
    // 按照标点符号和空格分割
    const parts = data.paragraph.split(/([，。！？、；：''""（）《》\s]+)/);
    return parts.filter(p => p && p.trim());
  }, [data.paragraph]);

  const handleWordClick = (word: string) => {
    // 忽略纯标点符号
    if (/^[，。！？、；：''""（）《》\s]+$/.test(word)) {
      return;
    }

    setLastClickedWord(word);

    // 检查是否是关键线索
    const isClue = data.clues.some(clue => word.includes(clue) || clue.includes(word));

    if (isClue) {
      // 找到对应的完整线索
      const fullClue = data.clues.find(clue => word.includes(clue) || clue.includes(word));
      if (fullClue && !foundClues.has(fullClue)) {
        setFoundClues(prev => new Set(prev).add(fullClue));
        // 清除错误提示
        setTimeout(() => setLastClickedWord(null), 2000);
      }
    } else {
      // 点错了
      setWrongAttempts(prev => [...prev, word]);
      setTimeout(() => {
        setWrongAttempts(prev => prev.filter(w => w !== word));
        setLastClickedWord(null);
      }, 1500);
    }
  };

  const allCluesFound = foundClues.size === data.clues.length;

  // 检查一个词是否包含已找到的线索
  const isWordPartOfFoundClue = (word: string): string | null => {
    for (const clue of foundClues) {
      if (word.includes(clue) || clue.includes(word)) {
        return clue;
      }
    }
    return null;
  };

  return (
    <Card>
      <div className="p-6 flex gap-6">
        {/* 左侧：完整文章 */}
        <div className="w-1/3 flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <BookOpenIcon className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-bold text-blue-800">{article.title}</h3>
          </div>
          <div className="flex-1 bg-slate-50 rounded-lg p-4 border border-slate-200 overflow-y-auto max-h-[70vh]">
            {article.paragraphs.map((para, i) => (
              <p key={i} className="mb-4 text-slate-700 leading-relaxed text-justify text-sm">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* 右侧：训练区域 */}
        <div className="w-2/3 flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <LightbulbIcon className="w-8 h-8 text-orange-500" />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-blue-800">入门侦探训练</h2>
              <p className="text-slate-600">
                目标：从下方段落中，<span className="font-bold text-orange-600">点击选出4个关键线索</span>（描写母亲辛劳、"我"情感的关键词）
              </p>
            </div>
          </div>

          {/* 训练段落 - 可点击任何词 */}
          <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-300 text-lg leading-relaxed mb-4">
            {paragraphWords.map((word, index) => {
              const foundClue = isWordPartOfFoundClue(word);
              const isWrong = wrongAttempts.includes(word);
              const isPunctuation = /^[，。！？、；：''""（）《》\s]+$/.test(word);

              return (
                <span
                  key={index}
                  onClick={() => handleWordClick(word)}
                  className={`
                    ${!isPunctuation ? 'cursor-pointer hover:bg-blue-100 transition-colors' : ''}
                    ${foundClue ? 'bg-green-200 text-green-800 font-bold px-1 rounded' : ''}
                    ${isWrong ? 'bg-red-200 text-red-800 animate-pulse' : ''}
                  `}
                  title={!isPunctuation ? '点击选择关键线索' : ''}
                >
                  {word}
                </span>
              );
            })}
          </div>

          {/* 反馈区域 */}
          {lastClickedWord && wrongAttempts.includes(lastClickedWord) && (
            <div className="mb-4 bg-red-50 border-2 border-red-300 rounded-lg p-3 flex items-center gap-2 animate-fade-in">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <p className="text-red-800 text-sm">
                "<span className="font-bold">{lastClickedWord}</span>" 不是关键线索。请找出能体现母亲辛劳和"我"情感的关键词。
              </p>
            </div>
          )}

          {/* 已找到的线索展示 */}
          <div className="mb-4 bg-white rounded-lg p-4 border border-slate-200">
            <p className="text-sm font-semibold text-slate-700 mb-2">
              已找到的关键线索 ({foundClues.size}/{data.clues.length}):
            </p>
            <div className="flex flex-wrap gap-2">
              {Array.from(foundClues).map((clue, i) => (
                <span
                  key={i}
                  className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium border border-green-300"
                >
                  ✓ {clue}
                </span>
              ))}
              {[...Array(data.clues.length - foundClues.size)].map((_, i) => (
                <span
                  key={`empty-${i}`}
                  className="bg-slate-100 text-slate-400 px-3 py-1 rounded-full text-sm border border-slate-200"
                >
                  ? 待发现
                </span>
              ))}
            </div>
          </div>

          {/* 提示说明 */}
          <div className="mb-4 bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-sm text-amber-900">
              <span className="font-bold">💡 提示：</span>关键线索通常是能够表现人物行为、情感、心理的重要词语。
              仔细阅读段落，思考哪些词最能体现母亲的辛苦和"我"的感动。
            </p>
          </div>

          {/* 进度和继续按钮 */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-slate-700">
              <CheckCircleIcon className={`w-6 h-6 ${allCluesFound ? 'text-green-500' : 'text-slate-400'}`}/>
              <span className="font-semibold">
                进度: <span className={allCluesFound ? 'text-green-600' : 'text-orange-600'}>{foundClues.size}</span> / {data.clues.length}
              </span>
            </div>
            <Button onClick={onComplete} disabled={!allCluesFound} size="large">
              {allCluesFound ? '太棒了，进入下一关！→' : '请找齐所有线索'}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BeginnerTraining;
