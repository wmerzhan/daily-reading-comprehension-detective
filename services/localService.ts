import { GeneratedContent } from '../types';
import { MOCK_ARTICLE, MOCK_BEGINNER_TRAINING_DATA, MOCK_METHODOLOGY_EXAMPLES, MOCK_QUIZ_QUESTIONS } from '../constants';
import { validateGeneratedContent, ValidationResult } from './validator';

/**
 * 本地内容生成服务
 * 不依赖外部 API，使用 Mock 数据或预生成的内容
 */

// 保存上传的图片到本地（供 Claude Code 分析使用）
export const saveImageForAnalysis = (base64Image: string, filename: string = 'uploaded-article.jpg'): string => {
  try {
    // 在浏览器环境中，我们创建一个下载链接让用户保存图片
    const link = document.createElement('a');
    link.href = `data:image/jpeg;base64,${base64Image}`;
    link.download = filename;

    // 同时保存到 localStorage 以便后续使用
    localStorage.setItem('lastUploadedImage', base64Image);
    localStorage.setItem('lastUploadedImageTime', new Date().toISOString());

    return filename;
  } catch (error) {
    console.error('Error saving image:', error);
    throw error;
  }
};

/**
 * 加载并验证预生成的内容（由 Claude Code 生成）
 * @returns 验证通过的内容，或 null（如果加载失败或验证不通过）
 */
export const loadGeneratedContent = async (): Promise<GeneratedContent | null> => {
  try {
    // 添加时间戳防止缓存
    const timestamp = new Date().getTime();
    const response = await fetch(`/data/generated-content.json?t=${timestamp}`, {
      cache: 'no-cache',
      headers: {
        'Cache-Control': 'no-cache'
      }
    });

    if (!response.ok) {
      console.log('📁 预生成文件不存在，将使用 Mock 数据');
      return null;
    }

    // 解析 JSON
    const content = await response.json();
    console.log('📥 成功读取 JSON 文件');

    // 验证内容格式
    const validationResult: ValidationResult = validateGeneratedContent(content);

    if (!validationResult.valid) {
      console.error('❌ 数据验证失败，将回退到 Mock 数据');
      console.error('📋 错误列表:');
      validationResult.errors.forEach((error, index) => {
        console.error(`  ${index + 1}. ${error}`);
      });

      if (validationResult.warnings.length > 0) {
        console.warn('⚠️ 警告列表:');
        validationResult.warnings.forEach((warning, index) => {
          console.warn(`  ${index + 1}. ${warning}`);
        });
      }

      // 保存验证结果供 UI 显示
      localStorage.setItem('lastValidationResult', JSON.stringify(validationResult));
      return null;
    }

    // 验证通过
    console.log('✅ 数据验证通过:', content.article.title);
    if (validationResult.warnings.length > 0) {
      console.warn(`⚠️ 发现 ${validationResult.warnings.length} 个警告（不影响使用）`);
      validationResult.warnings.forEach((warning, index) => {
        console.warn(`  ${index + 1}. ${warning}`);
      });
    }

    // 清除之前的验证错误
    localStorage.removeItem('lastValidationResult');

    return content as GeneratedContent;
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.error('❌ JSON 格式错误:', error.message);
      console.error('💡 提示: 检查文件中是否有中文引号、多余逗号等格式问题');
    } else {
      console.error('❌ 加载失败:', error);
    }
    return null;
  }
};

// 直接加载内容（优先加载 Claude 生成的内容，否则使用 Mock 数据）
export const loadContent = async (): Promise<GeneratedContent> => {
  console.log('🔄 开始加载内容...');

  // 首先尝试加载预生成的内容
  const preGenerated = await loadGeneratedContent();
  if (preGenerated) {
    console.log('✅ 使用 Claude Code 生成的内容:', preGenerated.article.title);
    console.log('📄 文章段落数:', preGenerated.article.paragraphs.length);
    return preGenerated;
  }

  // 如果没有预生成内容，使用 Mock 数据
  console.log('📚 使用演示数据（聪明的狐狸）');

  return {
    article: MOCK_ARTICLE,
    beginnerTraining: MOCK_BEGINNER_TRAINING_DATA,
    methodologyExamples: MOCK_METHODOLOGY_EXAMPLES,
    quizQuestions: MOCK_QUIZ_QUESTIONS,
  };
};

// 导出图片供 Claude Code 分析
export const exportImageForClaude = (): string | null => {
  const image = localStorage.getItem('lastUploadedImage');
  const time = localStorage.getItem('lastUploadedImageTime');

  if (image && time) {
    console.log(`Image uploaded at: ${time}`);
    console.log('To generate real content, share this image with Claude Code');
    return image;
  }

  return null;
};

/**
 * 获取最近一次的验证结果（如果有）
 * @returns 验证结果对象，或 null
 */
export const getLastValidationResult = (): ValidationResult | null => {
  try {
    const result = localStorage.getItem('lastValidationResult');
    if (result) {
      return JSON.parse(result) as ValidationResult;
    }
  } catch (error) {
    console.error('Failed to parse validation result:', error);
  }
  return null;
};
