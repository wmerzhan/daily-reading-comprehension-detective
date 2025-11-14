
import React, { useState } from 'react';
import { MethodologyExample, QuestionType } from '../types';
import { QUESTION_TYPES_ORDER } from '../constants';
import Card from './Card';
import Button from './Button';
import { BookOpenIcon } from './icons';

interface MethodologyRoomProps {
  examples: MethodologyExample[];
  onComplete: () => void;
}

const MethodologyRoom: React.FC<MethodologyRoomProps> = ({ examples, onComplete }) => {
  const [selectedType, setSelectedType] = useState<QuestionType>(QUESTION_TYPES_ORDER[0]);

  const selectedExample = examples.find(ex => ex.type === selectedType);

  return (
    <Card>
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <BookOpenIcon className="w-8 h-8 text-orange-500" />
          <div>
            <h2 className="text-2xl font-bold text-blue-800">题型破解室</h2>
            <p className="text-slate-600">目标：学习解题策略。选择一个题型来查看方法论吧！</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar for question types */}
          <nav className="md:w-1/4 flex-shrink-0">
            <ul className="space-y-2">
              {QUESTION_TYPES_ORDER.map(type => (
                <li key={type}>
                  <button
                    onClick={() => setSelectedType(type)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all text-sm md:text-base font-semibold ${
                      selectedType === type
                        ? 'bg-blue-500 text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-100 hover:text-blue-800'
                    }`}
                  >
                    {type}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content display */}
          <div className="md:w-3/4">
            {selectedExample && (
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-700 mb-2">核心要点</h3>
                  <p className="text-slate-800">{selectedExample.corePoints}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-700 mb-2">答题模板</h3>
                  <p className="text-slate-800 font-mono bg-slate-100 p-2 rounded">{selectedExample.template}</p>
                </div>
                <div className="border-t-2 border-dashed border-orange-300 my-4"></div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <h3 className="font-bold text-orange-700 mb-2">当前文章例题</h3>
                  <p className="text-slate-800 font-semibold mb-3">{selectedExample.exampleQuestion}</p>
                  <h4 className="font-bold text-orange-600 mb-2">答题示范：</h4>
                  <p className="text-slate-800 leading-relaxed">{selectedExample.modelAnswer}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-8 text-right">
            <Button onClick={onComplete}>我学会了，开始实战！</Button>
        </div>
      </div>
    </Card>
  );
};

export default MethodologyRoom;
