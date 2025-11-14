/**
 * 数据验证模块
 * 确保 Claude Code 生成的内容符合应用要求
 */

import {
  Article,
  BeginnerTrainingData,
  MethodologyExample,
  QuizQuestion,
  GeneratedContent,
  QuestionType
} from '../types';
import { QUESTION_TYPES_ORDER } from '../constants';

/**
 * 验证结果接口
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * 创建验证结果
 */
function createValidationResult(
  valid: boolean = true,
  errors: string[] = [],
  warnings: string[] = []
): ValidationResult {
  return { valid, errors, warnings };
}

/**
 * 验证文章数据
 */
export function validateArticle(article: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // 检查是否存在
  if (!article) {
    return createValidationResult(false, ['文章数据缺失'], []);
  }

  // 检查标题
  if (!article.title || typeof article.title !== 'string') {
    errors.push('文章标题缺失或格式错误');
  } else if (article.title.trim().length === 0) {
    errors.push('文章标题不能为空');
  } else if (article.title.length > 50) {
    warnings.push('文章标题过长（建议不超过50字）');
  }

  // 检查段落
  if (!Array.isArray(article.paragraphs)) {
    errors.push('文章段落必须是数组');
  } else {
    if (article.paragraphs.length < 3) {
      errors.push('文章段落至少需要3段');
    }
    if (article.paragraphs.length > 20) {
      warnings.push('文章段落过多（建议不超过20段）');
    }

    // 检查每个段落
    article.paragraphs.forEach((para: any, index: number) => {
      if (typeof para !== 'string') {
        errors.push(`第${index + 1}段不是字符串类型`);
      } else if (para.trim().length === 0) {
        errors.push(`第${index + 1}段为空`);
      }
    });
  }

  return createValidationResult(errors.length === 0, errors, warnings);
}

/**
 * 验证新手训练数据
 */
export function validateBeginnerTraining(training: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // 检查是否存在
  if (!training) {
    return createValidationResult(false, ['新手训练数据缺失'], []);
  }

  // 检查段落
  if (!training.paragraph || typeof training.paragraph !== 'string') {
    errors.push('训练段落缺失或格式错误');
  } else if (training.paragraph.trim().length < 20) {
    errors.push('训练段落过短（建议至少20字）');
  } else if (training.paragraph.length > 300) {
    warnings.push('训练段落过长（建议不超过300字）');
  }

  // 检查关键线索
  if (!Array.isArray(training.clues)) {
    errors.push('关键线索必须是数组');
  } else {
    // 必须恰好4个线索
    if (training.clues.length !== 4) {
      errors.push(`关键线索必须恰好4个（当前: ${training.clues.length}个）`);
    }

    // 检查每个线索
    training.clues.forEach((clue: any, index: number) => {
      if (typeof clue !== 'string') {
        errors.push(`第${index + 1}个线索不是字符串类型`);
      } else if (clue.trim().length === 0) {
        errors.push(`第${index + 1}个线索为空`);
      } else if (clue.length < 2) {
        warnings.push(`第${index + 1}个线索过短: "${clue}"`);
      } else if (clue.length > 15) {
        warnings.push(`第${index + 1}个线索过长: "${clue}"`);
      }
    });
  }

  return createValidationResult(errors.length === 0, errors, warnings);
}

/**
 * 验证方法论示例数组
 */
export function validateMethodologyExamples(examples: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // 检查是否存在
  if (!examples) {
    return createValidationResult(false, ['方法论示例数据缺失'], []);
  }

  // 必须是数组
  if (!Array.isArray(examples)) {
    return createValidationResult(false, ['方法论示例必须是数组'], []);
  }

  // 必须恰好10个
  if (examples.length !== 10) {
    errors.push(`方法论示例必须恰好10个（当前: ${examples.length}个）`);
  }

  // 检查是否包含全部题型
  const expectedTypes = QUESTION_TYPES_ORDER;
  const actualTypes = examples.map((ex: any) => ex.type);
  const missingTypes: string[] = [];
  const duplicateTypes: string[] = [];
  const typeCount = new Map<string, number>();

  expectedTypes.forEach(type => {
    const count = actualTypes.filter((t: string) => t === type).length;
    typeCount.set(type, count);

    if (count === 0) {
      missingTypes.push(type);
    } else if (count > 1) {
      duplicateTypes.push(`${type}(${count}次)`);
    }
  });

  if (missingTypes.length > 0) {
    errors.push(`缺少题型: ${missingTypes.join(', ')}`);
  }
  if (duplicateTypes.length > 0) {
    errors.push(`重复的题型: ${duplicateTypes.join(', ')}`);
  }

  // 检查每个示例
  examples.forEach((example: any, index: number) => {
    const prefix = `方法论示例[${index + 1}]`;

    if (!example.type) {
      errors.push(`${prefix}: 缺少 type 字段`);
    } else if (!expectedTypes.includes(example.type as QuestionType)) {
      errors.push(`${prefix}: 无效的题型 "${example.type}"`);
    }

    if (!example.corePoints || typeof example.corePoints !== 'string') {
      errors.push(`${prefix}: 缺少或无效的 corePoints`);
    } else if (example.corePoints.trim().length < 10) {
      warnings.push(`${prefix}: corePoints 过短`);
    }

    if (!example.template || typeof example.template !== 'string') {
      errors.push(`${prefix}: 缺少或无效的 template`);
    }

    if (!example.exampleQuestion || typeof example.exampleQuestion !== 'string') {
      errors.push(`${prefix}: 缺少或无效的 exampleQuestion`);
    }

    if (!example.modelAnswer || typeof example.modelAnswer !== 'string') {
      errors.push(`${prefix}: 缺少或无效的 modelAnswer`);
    } else if (example.modelAnswer.trim().length < 20) {
      warnings.push(`${prefix}: modelAnswer 过短（建议至少20字）`);
    }
  });

  return createValidationResult(errors.length === 0, errors, warnings);
}

/**
 * 验证测验题目数组
 */
export function validateQuizQuestions(questions: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // 检查是否存在
  if (!questions) {
    return createValidationResult(false, ['测验题目数据缺失'], []);
  }

  // 必须是数组
  if (!Array.isArray(questions)) {
    return createValidationResult(false, ['测验题目必须是数组'], []);
  }

  // 必须恰好10道题
  if (questions.length !== 10) {
    errors.push(`测验题目必须恰好10道（当前: ${questions.length}道）`);
  }

  // 检查是否包含全部题型
  const expectedTypes = QUESTION_TYPES_ORDER;
  const actualTypes = questions.map((q: any) => q.type);
  const missingTypes: string[] = [];
  const duplicateTypes: string[] = [];
  const typeCount = new Map<string, number>();

  expectedTypes.forEach(type => {
    const count = actualTypes.filter((t: string) => t === type).length;
    typeCount.set(type, count);

    if (count === 0) {
      missingTypes.push(type);
    } else if (count > 1) {
      duplicateTypes.push(`${type}(${count}次)`);
    }
  });

  if (missingTypes.length > 0) {
    errors.push(`缺少题型: ${missingTypes.join(', ')}`);
  }
  if (duplicateTypes.length > 0) {
    errors.push(`重复的题型: ${duplicateTypes.join(', ')}`);
  }

  // 检查每道题
  questions.forEach((question: any, index: number) => {
    const prefix = `测验题[${index + 1}]`;

    if (!question.type) {
      errors.push(`${prefix}: 缺少 type 字段`);
    } else if (!expectedTypes.includes(question.type as QuestionType)) {
      errors.push(`${prefix}: 无效的题型 "${question.type}"`);
    }

    if (!question.question || typeof question.question !== 'string') {
      errors.push(`${prefix}: 缺少或无效的 question`);
    } else if (question.question.trim().length < 5) {
      warnings.push(`${prefix}: 问题过短`);
    }

    // 如果有 options，说明是选择题
    if (question.options) {
      if (!Array.isArray(question.options)) {
        errors.push(`${prefix}: options 必须是数组`);
      } else {
        if (question.options.length < 2) {
          errors.push(`${prefix}: 选择题至少需要2个选项`);
        }
        if (question.options.length > 6) {
          warnings.push(`${prefix}: 选项过多（建议不超过6个）`);
        }

        // 检查答案是否在选项中
        if (!question.answer) {
          errors.push(`${prefix}: 缺少 answer 字段`);
        } else if (!question.options.includes(question.answer)) {
          errors.push(`${prefix}: 答案 "${question.answer}" 不在选项中`);
        }

        // 检查选项重复
        const uniqueOptions = new Set(question.options);
        if (uniqueOptions.size !== question.options.length) {
          errors.push(`${prefix}: 存在重复的选项`);
        }
      }
    } else {
      // 问答题
      if (!question.answer || typeof question.answer !== 'string') {
        errors.push(`${prefix}: 缺少或无效的 answer`);
      } else if (question.answer.trim().length < 10) {
        warnings.push(`${prefix}: 答案过短（建议至少10字）`);
      }
    }

    if (!question.analysis || typeof question.analysis !== 'string') {
      errors.push(`${prefix}: 缺少或无效的 analysis`);
    } else if (question.analysis.trim().length < 10) {
      warnings.push(`${prefix}: 解析过短（建议至少10字）`);
    }
  });

  return createValidationResult(errors.length === 0, errors, warnings);
}

/**
 * 验证完整的生成内容
 */
export function validateGeneratedContent(content: any): ValidationResult {
  const allErrors: string[] = [];
  const allWarnings: string[] = [];

  // 检查顶层结构
  if (!content) {
    return createValidationResult(false, ['内容数据为空'], []);
  }

  if (typeof content !== 'object') {
    return createValidationResult(false, ['内容数据必须是对象'], []);
  }

  // 验证各个部分
  const articleResult = validateArticle(content.article);
  const trainingResult = validateBeginnerTraining(content.beginnerTraining);
  const methodologyResult = validateMethodologyExamples(content.methodologyExamples);
  const quizResult = validateQuizQuestions(content.quizQuestions);

  // 收集所有错误和警告
  allErrors.push(...articleResult.errors);
  allErrors.push(...trainingResult.errors);
  allErrors.push(...methodologyResult.errors);
  allErrors.push(...quizResult.errors);

  allWarnings.push(...articleResult.warnings);
  allWarnings.push(...trainingResult.warnings);
  allWarnings.push(...methodologyResult.warnings);
  allWarnings.push(...quizResult.warnings);

  const isValid = allErrors.length === 0;

  // 输出验证结果摘要
  if (isValid) {
    console.log('✅ 数据验证通过');
    if (allWarnings.length > 0) {
      console.warn(`⚠️ ${allWarnings.length} 个警告:`, allWarnings);
    }
  } else {
    console.error(`❌ 数据验证失败: ${allErrors.length} 个错误`);
    allErrors.forEach(err => console.error(`  - ${err}`));
    if (allWarnings.length > 0) {
      console.warn(`⚠️ ${allWarnings.length} 个警告:`, allWarnings);
    }
  }

  return createValidationResult(isValid, allErrors, allWarnings);
}

/**
 * 格式化验证错误信息（用于用户界面显示）
 */
export function formatValidationErrors(result: ValidationResult): string {
  if (result.valid) {
    return '';
  }

  let message = '数据格式验证失败:\n\n';

  if (result.errors.length > 0) {
    message += '❌ 错误:\n';
    result.errors.forEach(err => {
      message += `  • ${err}\n`;
    });
  }

  if (result.warnings.length > 0) {
    message += '\n⚠️ 警告:\n';
    result.warnings.forEach(warn => {
      message += `  • ${warn}\n`;
    });
  }

  message += '\n💡 建议:\n';
  message += '  • 检查 PROMPT_TEMPLATE.md 文件了解正确格式\n';
  message += '  • 确保 JSON 文件符合所有要求\n';
  message += '  • 使用 JSON 验证工具检查格式: https://jsonlint.com/';

  return message;
}
