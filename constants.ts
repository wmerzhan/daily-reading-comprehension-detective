
import { QuestionType, Article, BeginnerTrainingData, MethodologyExample, QuizQuestion } from './types';

export const QUESTION_TYPES_ORDER: QuestionType[] = [
  QuestionType.Summarization,
  QuestionType.Appreciation,
  QuestionType.Implication,
  QuestionType.Function,
  QuestionType.Emotion,
  QuestionType.Inspiration,
  QuestionType.TitleAnalysis,
  QuestionType.WordChoice,
  QuestionType.Reference,
  QuestionType.Causation,
];

export const MOCK_ARTICLE: Article = {
  title: "聪明的狐狸",
  paragraphs: [
    "在一个宁静的森林里，住着一只名叫瑞克的狐狸。他不像其他狐狸那样只懂得追逐猎物，他更喜欢思考。每天清晨，当第一缕阳光透过树叶洒在林间空地上时，瑞克总会坐在他最喜欢的那块大石头上，观察着周围的一切。",
    "有一天，森林里传来一个坏消息： единственное, что я могу сделать, это то, что я могу сделать. 乌鸦们因为找不到足够的食物而日渐消瘦。瑞克听到后，决定帮助他们。他仔细观察了几天，发现乌鸦们总是试图去够高高挂在枝头的坚果，但因为树枝太滑，总是失败。",
    "瑞克想出了一个绝妙的主意。他找到了一些带有黏性的树脂，小心翼翼地涂在几根结实的藤条上。然后，他把这些藤条巧妙地缠绕在那些挂着坚果的树枝上。做完这一切，他便悄悄躲在远处观察。",
    "不久，一群乌鸦飞了过来。他们像往常一样准备放弃时，一只年轻的乌鸦发现了那些藤条。它好奇地踩了上去，惊奇地发现自己的爪子被牢牢地固定住了，一点也不滑！很快，所有的乌鸦都利用这些藤条，轻松地吃到了美味的坚果。他们高兴地向瑞克藏身的方向发出了感激的鸣叫。",
    "从那天起，瑞克成了森林里的英雄。动物们都明白了一个道理：智慧和善意，比单纯的力量更能够解决问题。"
  ]
};

export const MOCK_BEGINNER_TRAINING_DATA: BeginnerTrainingData = {
  paragraph: "瑞克想出了一个绝妙的主意。他找到了一些带有黏性的树脂，小心翼翼地涂在几根结实的藤条上。然后，他把这些藤条巧妙地缠绕在那些挂着坚果的树枝上。做完这一切，他便悄悄躲在远处观察。",
  clues: ["绝妙的主意", "黏性的树脂", "巧妙地缠绕"]
};

export const MOCK_METHODOLOGY_EXAMPLES: MethodologyExample[] = QUESTION_TYPES_ORDER.map(type => {
  switch (type) {
    case QuestionType.Summarization:
      return {
        type,
        corePoints: "抓住文章核心人物、事件和结果，用简洁的语言概括。",
        template: "本文讲述了（主角）通过（方法）解决了（问题），最终（结果）的故事。",
        exampleQuestion: "请用一句话概括这篇短文的主要内容。",
        modelAnswer: "这篇短文讲述了聪明的狐狸瑞克利用智慧，通过在树枝上缠绕涂有树脂的藤条，帮助乌鸦们成功获取食物的故事。"
      };
    case QuestionType.Appreciation:
      return {
        type,
        corePoints: "分析关键词、句的修辞手法、表达效果和作者意图。",
        template: "这句话运用了（修辞手法），生动形象地写出了（内容），表达了（情感/思想）。",
        exampleQuestion: "赏析“当第一缕阳光透过树叶洒在林间空地上时”这句话。",
        modelAnswer: "这句话运用了生动的景物描写，通过“第一缕阳光”、“透过树叶”、“洒在”等词语，营造了一个宁静、祥和的森林清晨景象，为主角瑞克的出场做了美好的铺垫，也暗示了他与自然和谐共处的形象。"
      };
    case QuestionType.Implication:
        return {
            type,
            corePoints: "理解词语的深层含义，结合上下文语境进行解释。",
            template: "这个词在文中指...，结合上下文，它的深层含义是...，表达了...",
            exampleQuestion: "文中说瑞克“不像其他狐狸那样只懂得追逐猎物”，这句话有什么深层含义？",
            modelAnswer: "这句话的深层含义是强调瑞克的与众不同。它通过对比，突出了瑞克善于思考、富有智慧的特点，为他后来能够想出办法帮助乌鸦埋下了伏笔。"
        };
    case QuestionType.Function:
        return {
            type,
            corePoints: "分析句子或段落在结构和内容上的作用。",
            template: "这段话在结构上起到了（承上启下/铺垫/总结）的作用，在内容上（引出下文/突出主题/深化中心）。",
            exampleQuestion: "文章第一段在全文中有什么作用？",
            modelAnswer: "第一段在全文中起到了铺垫和介绍背景的作用。它描绘了宁静的森林环境，并介绍了主角瑞克“喜欢思考”的核心性格特点，为后文他帮助乌鸦的故事展开做了铺垫。"
        };
    case QuestionType.Emotion:
        return {
            type,
            corePoints: "通过人物的言行、心理活动和环境描写来体会情感。",
            template: "从（某个词/某句话/某件事）中，我体会到了（人物）的（某种）情感。",
            exampleQuestion: "乌鸦们发出“感激的鸣叫”时，它们的心情是怎样的？",
            modelAnswer: "它们的心情是激动、喜悦和充满感激的。因为它们长期面临的食物困难，在瑞克的智慧帮助下得到了解决，这声鸣叫既是吃到食物的喜悦，更是对瑞克雪中送炭的真诚感谢。"
        };
    case QuestionType.Inspiration:
        return {
            type,
            corePoints: "从故事的结局、人物的精神品质中提炼出道理或启示。",
            template: "读完这个故事，我明白了（道理），我们应该学习（人物）的（品质）。",
            exampleQuestion: "这个故事给了你什么启示？",
            modelAnswer: "这个故事给我的启示是，智慧和善意是解决困难的强大力量。当我们遇到问题时，不应仅仅依赖蛮力，更应该多动脑筋思考，并乐于帮助他人，这样才能找到更好的解决办法。"
        };
    case QuestionType.TitleAnalysis:
        return {
            type,
            corePoints: "分析标题是否点明主旨、设置悬念或概括内容。",
            template: "这个标题好在...，它（概括了主要内容/点明了中心思想/吸引了读者）。",
            exampleQuestion: "你认为文章标题《聪明的狐狸》好在哪里？",
            modelAnswer: "这个标题《聪明的狐狸》非常好。首先，它直接点明了文章的主角（狐狸）和其最核心的特点（聪明）。其次，它概括了全文的主要内容，整个故事都是围绕狐狸如何运用聪明才智来解决问题展开的。最后，它能激发读者的阅读兴趣，让人想知道这只狐狸到底有多聪明。"
        };
    case QuestionType.WordChoice:
        return {
            type,
            corePoints: "体会关键词的精准性和表达效果，思考替换后语境是否改变。",
            template: "这个词用得好，因为它精准地写出了...，如果换成...，就无法表达出...的效果。",
            exampleQuestion: "为什么用“巧妙地”缠绕，而不是“用力地”缠绕？",
            modelAnswer: "用“巧妙地”更好。因为它突出了瑞克解决问题不是靠蛮力，而是靠智慧和技巧。这个词体现了他心思缜密、方法得当的特点。“用力地”则只强调力量，失去了原文中赞扬智慧的意味。"
        };
    case QuestionType.Reference:
        return {
            type,
            corePoints: "“这”、“那”、“它”等代词通常指代上文提到的人、事、物。",
            template: "文中的“它”指的是...",
            exampleQuestion: "第四段中，“它好奇地踩了上去”中的“它”指的是什么？",
            modelAnswer: "“它”指的是那只“年轻的乌鸦”。"
        };
    case QuestionType.Causation:
        return {
            type,
            corePoints: "理清事件的前因后果，找到导致某个结果发生的直接或间接原因。",
            template: "因为（原因），所以导致了（结果）。",
            exampleQuestion: "瑞克为什么会成为森林里的英雄？",
            modelAnswer: "瑞克成为森林里的英雄，是因为他运用自己的智慧和善意，想出了一个巧妙的办法，帮助乌鸦们解决了饥饿的难题，他的行为赢得了森林里所有动物的尊敬和爱戴。"
        };
    default:
      return {
        type,
        corePoints: "核心要点待补充。",
        template: "答题模板待补充。",
        exampleQuestion: "例题待补充。",
        modelAnswer: "答题示范待补充。"
      };
  }
});

export const MOCK_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    type: QuestionType.Summarization,
    question: "下列哪一项最能概括文章的主要内容？",
    options: [
      "一只狐狸喜欢在石头上思考。",
      "乌鸦们因为树枝太滑而吃不到坚果。",
      "聪明的狐狸瑞克用智慧帮助乌鸦解决了食物危机。",
      "森林里的动物都很尊敬瑞克。"
    ],
    answer: "聪明的狐狸瑞克用智慧帮助乌鸦解决了食物危机。",
    analysis: "该选项最全面，包含了主角（狐狸瑞克）、事件（帮助乌鸦）和核心要素（用智慧解决危机）。"
  },
  {
    type: QuestionType.Appreciation,
    question: "对“他不像其他狐狸那样只懂得追逐猎物，他更喜欢思考”这句话的赏析，不正确的是？",
    options: [
        "运用了对比手法。",
        "突出了瑞克善于思考的特点。",
        "为后文他能想出办法埋下伏笔。",
        "说明瑞克不擅长捕猎。"
    ],
    answer: "说明瑞克不擅长捕猎。",
    analysis: "文中只是说他“更喜欢思考”，并没有说他不擅长捕猎，这是对原文的错误推断。"
  },
  {
    type: QuestionType.Implication,
    question: "文章结尾说“智慧和善意，比单纯的力量更能够解决问题”，这句话的含义是什么？",
    answer: "这句话揭示了文章的主题，强调了动脑筋思考和怀有帮助他人的好心肠，在克服困难时比空有一身力气更重要、更有效。",
    analysis: "这是文章的点睛之笔，直接说出了故事蕴含的道理，是对瑞克行为的总结和升华。"
  },
  {
    type: QuestionType.Function,
    question: "文章第四段详细描写乌鸦们如何利用藤条吃到坚果，这段内容有什么作用？",
    answer: "这段内容的作用是具体展示瑞克方法的有效性，通过乌鸦成功的例子，验证了瑞克智慧的价值，使故事情节更完整、更有说服力。",
    analysis: "如果缺少这段，故事就会在瑞克想出办法后戛然而止，读者无法得知方法是否奏效，情节就会不完整。"
  },
  {
    type: QuestionType.Emotion,
    question: "从第二段“乌鸦们因为找不到足够的食物而日渐消瘦”中，可以体会到乌鸦们怎样的心情？",
    options: ["焦急和无助", "懒惰和贪婪", "愤怒和嫉妒", "平静和满足"],
    answer: "焦急和无助",
    analysis: "“日渐消瘦”表明它们长期处于饥饿状态，努力尝试却失败，因此心情必然是焦急而又无助的。"
  },
  {
    type: QuestionType.Inspiration,
    question: "读完这个故事，你认为我们应该学习瑞克的什么品质？",
    answer: "我们应该学习瑞克善于观察、勤于思考的习惯，以及乐于助人、心怀善意的品德。",
    analysis: "瑞克的成功源于两个方面：一是他的智慧（观察和思考），二是他的品德（善意）。"
  },
  {
    type: QuestionType.TitleAnalysis,
    question: "如果把文章标题从《聪明的狐狸》改成《乐于助人的瑞克》，你觉得哪个更好？为什么？",
    answer: "原标题《聪明的狐狸》更好。因为“聪明”是瑞克解决问题的核心手段，更能体现故事的精髓。而“乐于助人”虽然也是他的品质，但故事的重点在于他如何“巧妙地”助人，核心还是智慧。",
    analysis: "一个好的标题应该能抓住文章最核心、最独特的要素。“聪明”比“乐于助人”更能概括这个故事的特点。"
  },
  {
    type: QuestionType.WordChoice,
    question: "第三段中，如果将“小心翼翼地涂在”换成“随便地涂在”，表达效果有什么不同？",
    answer: "“小心翼翼”体现了瑞克做事认真、考虑周全的态度，确保他的计划能够成功。“随便地”则显得很敷衍，无法体现瑞克为了帮助乌鸦而付出的努力和缜密的心思，削弱了人物形象。",
    analysis: "关键词语的选择对于塑造人物形象至关重要。“小心翼翼”这个词能让读者感受到瑞克的认真和善良。"
  },
  {
    type: QuestionType.Reference,
    question: "第三段末尾，“做完这一切”中的“这一切”指的是哪些事？",
    answer: "“这一切”指的是瑞克为了帮助乌鸦所做的一系列准备工作，具体包括：找到带有黏性的树脂，把它涂在结实的藤条上，再把这些藤条缠绕在挂着坚果的树枝上。",
    analysis: "指代类问题需要向上文寻找答案，找到代词所替代的具体内容。"
  },
  {
    type: QuestionType.Causation,
    question: "乌鸦们最初吃不到坚果的根本原因是什么？",
    options: ["坚果长得太高", "树枝太滑", "它们不够努力", "没有狐狸的帮助"],
    answer: "树枝太滑",
    analysis: "文章中明确提到“但因为树枝太滑，总是失败”，这是它们面临的直接困难，也是瑞克需要解决的核心问题。"
  }
];
