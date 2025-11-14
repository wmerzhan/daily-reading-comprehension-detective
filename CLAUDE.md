# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an AI-powered educational web application called "Daily Reading Comprehension Detective" (小侦探阅读理解工坊). It helps students practice Chinese reading comprehension by:
1. Accepting an uploaded image of a Chinese reading article
2. Using Gemini AI to perform OCR and extract the article text
3. Generating comprehensive educational content including training exercises, methodology guides, and quizzes
4. Providing an interactive, gamified learning experience through multiple stages

The app is built with React, TypeScript, Vite, and the Google Gemini API.

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (starts on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Setup

**新架构：本地服务 + Claude Code 协作**

应用已改为使用本地服务，不再依赖外部 Gemini API：
- 默认使用 Mock 数据进行演示（constants.ts 中的 MOCK_* 数据）
- 支持通过 Claude Code 分析真实图片并生成内容
- 生成的内容保存到 `public/data/generated-content.json`
- 应用会优先加载预生成的内容，如无则使用 Mock 数据

## Architecture

### Application Flow

The app follows a linear, stage-based progression:

1. **Welcome Stage** (`currentView: 'welcome'`)
   - Displays app introduction and current loaded content
   - Shows validation errors if content generation failed
   - User clicks "Start Learning" to begin

2. **Beginner Training Stage** (`currentView: 'training'`)
   - **Dual-column layout**: Full article on left, interactive training on right
   - **Interactive word selection**: Click any word in the training paragraph to identify key clues
   - **Real-time feedback**: Green highlight for correct selections, red pulse + error message for wrong ones
   - **Progress tracking**: Must find all 4 key clues to proceed
   - Teaches students to actively identify important information through trial and feedback

3. **Methodology Room Stage** (`currentView: 'methodology'`)
   - Shows 10 question types with templates and examples
   - Each type includes: core points, answer template, example question, and model answer

4. **Quiz Zone Stage** (`currentView: 'quiz'`)
   - 10 questions (one per question type)
   - Mix of multiple choice and open-ended questions
   - Questions are generated based on the article content

5. **Assessment Station Stage** (`currentView: 'assessment'`)
   - **Dual-column layout**: Full article on left, answer review on right
   - Shows final score with badge based on performance
   - **Comprehensive answer review**: For each question, displays:
     - Question type methodology (core points + template)
     - User's answer vs. standard answer
     - Detailed analysis showing how to apply the template
   - Option to restart with new content

### Key Components Structure

- **App.tsx**: Main orchestrator managing view state and data flow
- **components/BeginnerTraining.tsx**: Interactive word-selection training with full article display
- **components/MethodologyRoom.tsx**: Displays all 10 question type methodologies
- **components/QuizZone.tsx**: Interactive quiz interface with answer collection
- **components/AssessmentStation.tsx**: Comprehensive results with dual-column answer review
- **components/ErrorMessage.tsx**: Validation error and warning display
- **components/Card.tsx** & **components/Button.tsx**: Reusable UI components
- **components/icons.tsx**: SVG icon components
- **services/localService.ts**: Content loading with validation and fallback
- **services/validator.ts**: JSON data validation and error reporting

### Question Types System

The app is structured around 10 specific Chinese reading comprehension question types defined in `types.ts` as the `QuestionType` enum:

1. 概括类 (Summarization)
2. 赏析类 (Appreciation)
3. 含义类 (Implication)
4. 作用类 (Function)
5. 情感类 (Emotion)
6. 启示类 (Inspiration)
7. 标题类 (TitleAnalysis)
8. 词语替换/删除类 (WordChoice)
9. 指代类 (Reference)
10. 原因类 (Causation)

The order is critical and maintained via `QUESTION_TYPES_ORDER` in constants.ts.

### AI Service Integration

**services/localService.ts** handles content generation:

- **Local-first approach**: No external API dependencies required
- **Mock data fallback**: Uses comprehensive example data from constants.ts
- **Claude Code integration**: Supports real image analysis through Claude Code workflow

**Workflow for generating real content:**
1. User uploads image in the web app
2. Image is saved to localStorage (can be exported)
3. Share the image with Claude Code for analysis
4. Claude generates educational content and saves to `public/data/generated-content.json`
5. App automatically loads the generated content on next use

### Data Flow

```
App startup (useEffect on mount)
  → localService.loadContent()
    → validator.validateContent() checks public/data/generated-content.json
      → If valid: use generated content
      → If invalid or missing: use MOCK data from constants.ts
    → Return validation result (errors/warnings)
  → App.tsx stores in generatedContent state
  → ValidationResult displayed on welcome screen if errors exist
  → Components consume generatedContent for each stage
  → User answers collected in userAnswers state
  → Score calculated via useMemo in App.tsx

Alternative flow (with Claude Code):
User provides article image to Claude Code
  → Claude analyzes image (OCR + content generation)
  → Claude saves result to public/data/generated-content.json
  → User refreshes app
  → App loads and validates generated content automatically
  → If validation fails: shows errors, falls back to MOCK data
```

### Scoring Logic

Located in App.tsx:53-70:
- Multiple choice: Exact string match with correct answer
- Open-ended: Simple heuristic (answer length > 5 characters counts as correct)
- Score calculation is memoized for performance

### TypeScript Path Aliases

The project uses `@/*` alias (tsconfig.json:21-24) to import from root:
```typescript
import { generateEducationalContent } from '@/services/geminiService';
```

### Styling

Uses Tailwind CSS via inline className props. The design has a playful, educational theme with:
- Blue/orange color scheme
- Card-based layouts
- Responsive design with max-width containers

## Important Notes

- **Local-first architecture**: No external API dependencies, works offline with mock data
- **Mock data in constants.ts**: Contains complete example content (MOCK_ARTICLE, MOCK_BEGINNER_TRAINING_DATA, etc.) for demonstration
- **Claude Code integration**: Real content generation via Claude Code analyzing uploaded images
- **No backend**: This is a fully client-side application
- **No testing setup**: No test runner or test files are configured
- **Static typing**: Strong TypeScript types ensure data consistency across content generation and UI components
- **Single page application**: No routing, state-based view switching only

## Using Claude Code for Real Content Generation

When a user wants to analyze a real article image:

1. User uploads image in the web app (saved to localStorage)
2. User provides the image to Claude Code
3. Claude analyzes the image and generates structured content:
   - Extracts article text via OCR
   - Generates beginner training data
   - Creates methodology examples
   - Generates quiz questions
4. Claude saves the result to `public/data/generated-content.json`
5. User refreshes the web app to see the custom content

This workflow allows the app to work independently while optionally leveraging Claude's multimodal capabilities for real content.
