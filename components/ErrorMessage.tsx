import React from 'react';
import { ValidationResult } from '../services/validator';
import Card from './Card';
import { AlertCircle, AlertTriangle, Info } from './icons';

/**
 * ErrorMessage 组件
 * 用于显示数据验证错误和警告信息
 */

interface ErrorMessageProps {
  validationResult: ValidationResult;
  onDismiss?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  validationResult,
  onDismiss
}) => {
  const { errors, warnings } = validationResult;

  if (errors.length === 0 && warnings.length === 0) {
    return null;
  }

  return (
    <Card className="mb-6 border-2 border-red-500 bg-red-50">
      <div className="space-y-4">
        {/* 标题栏 */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <h3 className="text-lg font-bold text-red-900">
              数据验证失败
            </h3>
          </div>
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="text-red-600 hover:text-red-800 text-xl font-bold"
              aria-label="关闭"
            >
              ×
            </button>
          )}
        </div>

        {/* 说明文本 */}
        <p className="text-red-800">
          生成的内容格式不符合要求，应用已自动回退到演示数据。
        </p>

        {/* 错误列表 */}
        {errors.length > 0 && (
          <div className="bg-white rounded-lg p-4 border border-red-300">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h4 className="font-bold text-red-900">
                错误 ({errors.length})
              </h4>
            </div>
            <ul className="space-y-2">
              {errors.map((error, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-red-800">
                  <span className="font-bold min-w-[20px]">{index + 1}.</span>
                  <span>{error}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 警告列表 */}
        {warnings.length > 0 && (
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-300">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <h4 className="font-bold text-yellow-900">
                警告 ({warnings.length})
              </h4>
            </div>
            <ul className="space-y-2">
              {warnings.map((warning, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-yellow-800">
                  <span className="font-bold min-w-[20px]">{index + 1}.</span>
                  <span>{warning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 解决建议 */}
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-300">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-5 h-5 text-blue-600" />
            <h4 className="font-bold text-blue-900">
              如何解决？
            </h4>
          </div>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <span className="font-bold">•</span>
              <span>
                请查阅 <code className="bg-blue-100 px-1 rounded">PROMPT_TEMPLATE.md</code> 文件了解正确的数据格式
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">•</span>
              <span>
                确保 JSON 文件中没有中文引号 <code className="bg-blue-100 px-1 rounded">"</code> 和 <code className="bg-blue-100 px-1 rounded">"</code>，应使用英文单引号 <code className="bg-blue-100 px-1 rounded">'</code>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">•</span>
              <span>
                验证 JSON 格式：
                <a
                  href="https://jsonlint.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline ml-1"
                >
                  https://jsonlint.com/
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">•</span>
              <span>
                检查控制台输出，查看详细的错误信息
              </span>
            </li>
          </ul>
        </div>

        {/* 技术细节（可折叠） */}
        <details className="bg-gray-50 rounded-lg p-4 border border-gray-300">
          <summary className="font-bold text-gray-900 cursor-pointer hover:text-gray-700">
            技术细节（点击展开）
          </summary>
          <div className="mt-3 text-sm text-gray-700 space-y-2">
            <p>
              <strong>验证时间：</strong> {new Date().toLocaleString('zh-CN')}
            </p>
            <p>
              <strong>文件位置：</strong> <code className="bg-gray-200 px-1 rounded">public/data/generated-content.json</code>
            </p>
            <p>
              <strong>状态：</strong> 已回退到 Mock 数据（演示内容）
            </p>
          </div>
        </details>
      </div>
    </Card>
  );
};

/**
 * 简化版错误提示（用于行内显示）
 */
interface InlineErrorProps {
  message: string;
  type?: 'error' | 'warning' | 'info';
}

export const InlineError: React.FC<InlineErrorProps> = ({
  message,
  type = 'error'
}) => {
  const styles = {
    error: 'bg-red-100 text-red-800 border-red-300',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    info: 'bg-blue-100 text-blue-800 border-blue-300'
  };

  const icons = {
    error: <AlertCircle className="w-4 h-4" />,
    warning: <AlertTriangle className="w-4 h-4" />,
    info: <Info className="w-4 h-4" />
  };

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${styles[type]}`}>
      {icons[type]}
      <span className="text-sm">{message}</span>
    </div>
  );
};
