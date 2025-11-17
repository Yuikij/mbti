// MBTI 测试题库

// Step I 标准版题库 - 93道题
// 测试4个维度：E/I (外向/内向), S/N (实感/直觉), T/F (思考/情感), J/P (判断/知觉)
export const step1Questions = [
  // E/I 维度题目 (1-23)
  { id: 1, question: "在社交聚会上，我通常感到精力充沛。", dimension: "E", reverse: false },
  { id: 2, question: "我更喜欢独自思考问题，而不是和别人讨论。", dimension: "I", reverse: false },
  { id: 3, question: "我很容易与陌生人展开对话。", dimension: "E", reverse: false },
  { id: 4, question: "长时间的社交活动会让我感到疲惫。", dimension: "I", reverse: false },
  { id: 5, question: "我喜欢成为关注的焦点。", dimension: "E", reverse: false },
  { id: 6, question: "我需要独处的时间来恢复精力。", dimension: "I", reverse: false },
  { id: 7, question: "我在人群中感到更有活力。", dimension: "E", reverse: false },
  { id: 8, question: "我更喜欢一对一的深入交谈，而不是群体讨论。", dimension: "I", reverse: false },
  { id: 9, question: "我经常主动结识新朋友。", dimension: "E", reverse: false },
  { id: 10, question: "我倾向于先思考再行动。", dimension: "I", reverse: false },
  { id: 11, question: "我喜欢参加各种社交活动。", dimension: "E", reverse: false },
  { id: 12, question: "我觉得独自工作比团队合作更高效。", dimension: "I", reverse: false },
  { id: 13, question: "我很快就能融入新的社交环境。", dimension: "E", reverse: false },
  { id: 14, question: "我更喜欢在安静的环境中工作。", dimension: "I", reverse: false },
  { id: 15, question: "我喜欢分享我的想法和感受。", dimension: "E", reverse: false },
  { id: 16, question: "我倾向于保留自己的想法。", dimension: "I", reverse: false },
  { id: 17, question: "我在与人交流中获得灵感。", dimension: "E", reverse: false },
  { id: 18, question: "我喜欢在做决定前有充足的独处时间。", dimension: "I", reverse: false },
  { id: 19, question: "我经常是谈话的发起者。", dimension: "E", reverse: false },
  { id: 20, question: "我更喜欢通过文字而不是面对面交流。", dimension: "I", reverse: false },
  { id: 21, question: "我喜欢结识很多不同的人。", dimension: "E", reverse: false },
  { id: 22, question: "我有几个亲密的朋友就足够了。", dimension: "I", reverse: false },
  { id: 23, question: "我在团队讨论中很活跃。", dimension: "E", reverse: false },

  // S/N 维度题目 (24-46)
  { id: 24, question: "我更关注事实和细节。", dimension: "S", reverse: false },
  { id: 25, question: "我经常思考未来的可能性。", dimension: "N", reverse: false },
  { id: 26, question: "我喜欢按照既定的步骤完成任务。", dimension: "S", reverse: false },
  { id: 27, question: "我倾向于从大局出发看问题。", dimension: "N", reverse: false },
  { id: 28, question: "我相信实践经验胜过理论。", dimension: "S", reverse: false },
  { id: 29, question: "我喜欢探索新的概念和理论。", dimension: "N", reverse: false },
  { id: 30, question: "我注重当下的实际情况。", dimension: "S", reverse: false },
  { id: 31, question: "我经常想象未来的情景。", dimension: "N", reverse: false },
  { id: 32, question: "我喜欢处理具体的、实际的问题。", dimension: "S", reverse: false },
  { id: 33, question: "我喜欢抽象和隐喻的表达方式。", dimension: "N", reverse: false },
  { id: 34, question: "我更相信已被证实的方法。", dimension: "S", reverse: false },
  { id: 35, question: "我喜欢创新和尝试新方法。", dimension: "N", reverse: false },
  { id: 36, question: "我注重细节的准确性。", dimension: "S", reverse: false },
  { id: 37, question: "我关注事物之间的联系和模式。", dimension: "N", reverse: false },
  { id: 38, question: "我喜欢循序渐进地学习。", dimension: "S", reverse: false },
  { id: 39, question: "我喜欢跳跃式的思维方式。", dimension: "N", reverse: false },
  { id: 40, question: "我相信眼见为实。", dimension: "S", reverse: false },
  { id: 41, question: "我相信直觉和预感。", dimension: "N", reverse: false },
  { id: 42, question: "我喜欢遵循传统的做法。", dimension: "S", reverse: false },
  { id: 43, question: "我喜欢探索新的可能性。", dimension: "N", reverse: false },
  { id: 44, question: "我注重实用性。", dimension: "S", reverse: false },
  { id: 45, question: "我对理论和概念很感兴趣。", dimension: "N", reverse: false },
  { id: 46, question: "我更关注现在而不是未来。", dimension: "S", reverse: false },

  // T/F 维度题目 (47-69)
  { id: 47, question: "做决定时，我更依赖逻辑分析。", dimension: "T", reverse: false },
  { id: 48, question: "做决定时，我更考虑对他人的影响。", dimension: "F", reverse: false },
  { id: 49, question: "我认为公平比和谐更重要。", dimension: "T", reverse: false },
  { id: 50, question: "我很容易理解他人的情感。", dimension: "F", reverse: false },
  { id: 51, question: "我倾向于客观地分析问题。", dimension: "T", reverse: false },
  { id: 52, question: "我在做决定时会考虑人际关系。", dimension: "F", reverse: false },
  { id: 53, question: "我认为真相比同情更重要。", dimension: "T", reverse: false },
  { id: 54, question: "我很在意别人的感受。", dimension: "F", reverse: false },
  { id: 55, question: "我喜欢基于事实进行批判性思考。", dimension: "T", reverse: false },
  { id: 56, question: "我倾向于以人为本做决定。", dimension: "F", reverse: false },
  { id: 57, question: "在争论中，我注重逻辑的严密性。", dimension: "T", reverse: false },
  { id: 58, question: "我很容易对他人产生同情。", dimension: "F", reverse: false },
  { id: 59, question: "我更看重能力而非人际关系。", dimension: "T", reverse: false },
  { id: 60, question: "我喜欢帮助他人解决情感问题。", dimension: "F", reverse: false },
  { id: 61, question: "我认为客观性很重要。", dimension: "T", reverse: false },
  { id: 62, question: "我经常考虑他人的需求。", dimension: "F", reverse: false },
  { id: 63, question: "我喜欢系统地解决问题。", dimension: "T", reverse: false },
  { id: 64, question: "我重视和谐的人际关系。", dimension: "F", reverse: false },
  { id: 65, question: "我倾向于理性而非感性。", dimension: "T", reverse: false },
  { id: 66, question: "我容易被感人的故事打动。", dimension: "F", reverse: false },
  { id: 67, question: "我认为效率比人情更重要。", dimension: "T", reverse: false },
  { id: 68, question: "我喜欢赞美和鼓励他人。", dimension: "F", reverse: false },
  { id: 69, question: "我更注重事实而非情感。", dimension: "T", reverse: false },

  // J/P 维度题目 (70-93)
  { id: 70, question: "我喜欢提前计划和安排。", dimension: "J", reverse: false },
  { id: 71, question: "我喜欢保持灵活和开放的选择。", dimension: "P", reverse: false },
  { id: 72, question: "我倾向于按时完成任务。", dimension: "J", reverse: false },
  { id: 73, question: "我喜欢在最后期限前享受自由时间。", dimension: "P", reverse: false },
  { id: 74, question: "我喜欢有条理的生活方式。", dimension: "J", reverse: false },
  { id: 75, question: "我喜欢随机应变。", dimension: "P", reverse: false },
  { id: 76, question: "我倾向于做决定后就不再改变。", dimension: "J", reverse: false },
  { id: 77, question: "我喜欢保持选项开放。", dimension: "P", reverse: false },
  { id: 78, question: "我喜欢制定详细的待办事项清单。", dimension: "J", reverse: false },
  { id: 79, question: "我喜欢顺其自然。", dimension: "P", reverse: false },
  { id: 80, question: "我倾向于尽早完成任务。", dimension: "J", reverse: false },
  { id: 81, question: "我在时间压力下工作得更好。", dimension: "P", reverse: false },
  { id: 82, question: "我喜欢有明确的规则和结构。", dimension: "J", reverse: false },
  { id: 83, question: "我喜欢探索多种可能性。", dimension: "P", reverse: false },
  { id: 84, question: "我喜欢按计划行事。", dimension: "J", reverse: false },
  { id: 85, question: "我喜欢即兴发挥。", dimension: "P", reverse: false },
  { id: 86, question: "我需要明确的目标和截止日期。", dimension: "J", reverse: false },
  { id: 87, question: "我适应变化很快。", dimension: "P", reverse: false },
  { id: 88, question: "我喜欢整洁有序的环境。", dimension: "J", reverse: false },
  { id: 89, question: "我不介意有点混乱的环境。", dimension: "P", reverse: false },
  { id: 90, question: "我倾向于做出明确的决定。", dimension: "J", reverse: false },
  { id: 91, question: "我喜欢保持灵活性。", dimension: "P", reverse: false },
  { id: 92, question: "我喜欢事先知道将要发生什么。", dimension: "J", reverse: false },
  { id: 93, question: "我喜欢惊喜和意外。", dimension: "P", reverse: false },
];

// Step II 进阶版题库 - 144道题
// 包含20个子维度（每个主维度5个子维度）
export const step2Questions = [
  // E/I 维度 - 36题 (1-36)
  // E/I 子维度1: 主动性 (1-7)
  { id: 1, question: "我经常主动发起活动和聚会。", dimension: "E", subDimension: "E-Initiative", reverse: false },
  { id: 2, question: "我倾向于等待别人先开口。", dimension: "I", subDimension: "I-Receptive", reverse: false },
  { id: 3, question: "我喜欢引导对话的方向。", dimension: "E", subDimension: "E-Initiative", reverse: false },
  { id: 4, question: "我更愿意让别人来主导交流。", dimension: "I", subDimension: "I-Receptive", reverse: false },
  { id: 5, question: "在小组中，我通常是第一个提出想法的人。", dimension: "E", subDimension: "E-Initiative", reverse: false },
  { id: 6, question: "我喜欢观察和倾听多于表达。", dimension: "I", subDimension: "I-Receptive", reverse: false },
  { id: 7, question: "我经常主动联系朋友。", dimension: "E", subDimension: "E-Initiative", reverse: false },

  // E/I 子维度2: 表达性 (8-14)
  { id: 8, question: "我很容易表达我的想法和感受。", dimension: "E", subDimension: "E-Expressive", reverse: false },
  { id: 9, question: "我需要时间来整理想法才能表达。", dimension: "I", subDimension: "I-Contained", reverse: false },
  { id: 10, question: "我喜欢边说边想。", dimension: "E", subDimension: "E-Expressive", reverse: false },
  { id: 11, question: "我倾向于三思而后言。", dimension: "I", subDimension: "I-Contained", reverse: false },
  { id: 12, question: "我的情绪很容易被别人察觉。", dimension: "E", subDimension: "E-Expressive", reverse: false },
  { id: 13, question: "我倾向于不轻易流露情绪。", dimension: "I", subDimension: "I-Contained", reverse: false },
  { id: 14, question: "我喜欢分享我的日常经历。", dimension: "E", subDimension: "E-Expressive", reverse: false },

  // E/I 子维度3: 社交范围 (15-21)
  { id: 15, question: "我喜欢认识很多不同的人。", dimension: "E", subDimension: "E-Gregarious", reverse: false },
  { id: 16, question: "我更喜欢与少数几个亲密朋友交往。", dimension: "I", subDimension: "I-Intimate", reverse: false },
  { id: 17, question: "我喜欢参加大型聚会。", dimension: "E", subDimension: "E-Gregarious", reverse: false },
  { id: 18, question: "我更享受小规模的聚会。", dimension: "I", subDimension: "I-Intimate", reverse: false },
  { id: 19, question: "我很容易在人群中感到自在。", dimension: "E", subDimension: "E-Gregarious", reverse: false },
  { id: 20, question: "在大型社交场合我会感到不自在。", dimension: "I", subDimension: "I-Intimate", reverse: false },
  { id: 21, question: "我喜欢扩大我的社交圈。", dimension: "E", subDimension: "E-Gregarious", reverse: false },

  // E/I 子维度4: 热情度 (22-28)
  { id: 22, question: "我对新想法总是充满热情。", dimension: "E", subDimension: "E-Enthusiastic", reverse: false },
  { id: 23, question: "我对新事物持保留态度。", dimension: "I", subDimension: "I-Quiet", reverse: false },
  { id: 24, question: "我的能量水平通常很高。", dimension: "E", subDimension: "E-Enthusiastic", reverse: false },
  { id: 25, question: "我倾向于保持冷静和沉着。", dimension: "I", subDimension: "I-Quiet", reverse: false },
  { id: 26, question: "我很容易被激发兴奋。", dimension: "E", subDimension: "E-Enthusiastic", reverse: false },
  { id: 27, question: "我更喜欢平静的氛围。", dimension: "I", subDimension: "I-Quiet", reverse: false },
  { id: 28, question: "我喜欢充满活力的环境。", dimension: "E", subDimension: "E-Enthusiastic", reverse: false },

  // E/I 子维度5: 参与度 (29-36)
  { id: 29, question: "我喜欢积极参与团队活动。", dimension: "E", subDimension: "E-Active", reverse: false },
  { id: 30, question: "我更喜欢作为观察者参与。", dimension: "I", subDimension: "I-Reflective", reverse: false },
  { id: 31, question: "我倾向于在行动中学习。", dimension: "E", subDimension: "E-Active", reverse: false },
  { id: 32, question: "我更喜欢通过思考来理解事物。", dimension: "I", subDimension: "I-Reflective", reverse: false },
  { id: 33, question: "我喜欢参与各种活动和项目。", dimension: "E", subDimension: "E-Active", reverse: false },
  { id: 34, question: "我需要安静的时间来处理信息。", dimension: "I", subDimension: "I-Reflective", reverse: false },
  { id: 35, question: "我更喜欢实践而非理论。", dimension: "E", subDimension: "E-Active", reverse: false },
  { id: 36, question: "我喜欢深入思考问题。", dimension: "I", subDimension: "I-Reflective", reverse: false },

  // S/N 维度 - 36题 (37-72)
  // S/N 子维度1: 关注点 (37-43)
  { id: 37, question: "我更关注具体的事实。", dimension: "S", subDimension: "S-Concrete", reverse: false },
  { id: 38, question: "我更关注抽象的概念。", dimension: "N", subDimension: "N-Abstract", reverse: false },
  { id: 39, question: "我喜欢处理实际的问题。", dimension: "S", subDimension: "S-Concrete", reverse: false },
  { id: 40, question: "我喜欢探讨理论问题。", dimension: "N", subDimension: "N-Abstract", reverse: false },
  { id: 41, question: "我注重细节和精确度。", dimension: "S", subDimension: "S-Concrete", reverse: false },
  { id: 42, question: "我更关注整体图景。", dimension: "N", subDimension: "N-Abstract", reverse: false },
  { id: 43, question: "我相信实际经验。", dimension: "S", subDimension: "S-Concrete", reverse: false },

  // S/N 子维度2: 时间取向 (44-50)
  { id: 44, question: "我更关注当下的情况。", dimension: "S", subDimension: "S-Realistic", reverse: false },
  { id: 45, question: "我经常思考未来的可能性。", dimension: "N", subDimension: "N-Imaginative", reverse: false },
  { id: 46, question: "我注重眼前的实际需求。", dimension: "S", subDimension: "S-Realistic", reverse: false },
  { id: 47, question: "我喜欢想象未来的情景。", dimension: "N", subDimension: "N-Imaginative", reverse: false },
  { id: 48, question: "我更相信已知的事实。", dimension: "S", subDimension: "S-Realistic", reverse: false },
  { id: 49, question: "我对未来充满好奇。", dimension: "N", subDimension: "N-Imaginative", reverse: false },
  { id: 50, question: "我注重此时此地。", dimension: "S", subDimension: "S-Realistic", reverse: false },

  // S/N 子维度3: 学习方式 (51-57)
  { id: 51, question: "我喜欢循序渐进的学习。", dimension: "S", subDimension: "S-Practical", reverse: false },
  { id: 52, question: "我喜欢跳跃式的学习。", dimension: "N", subDimension: "N-Conceptual", reverse: false },
  { id: 53, question: "我更喜欢实际应用的知识。", dimension: "S", subDimension: "S-Practical", reverse: false },
  { id: 54, question: "我对理论框架很感兴趣。", dimension: "N", subDimension: "N-Conceptual", reverse: false },
  { id: 55, question: "我喜欢遵循明确的步骤。", dimension: "S", subDimension: "S-Practical", reverse: false },
  { id: 56, question: "我喜欢探索新的思路。", dimension: "N", subDimension: "N-Conceptual", reverse: false },
  { id: 57, question: "我注重实用性。", dimension: "S", subDimension: "S-Practical", reverse: false },

  // S/N 子维度4: 创新性 (58-64)
  { id: 58, question: "我更喜欢使用传统方法。", dimension: "S", subDimension: "S-Traditional", reverse: false },
  { id: 59, question: "我喜欢创新和尝试新方法。", dimension: "N", subDimension: "N-Original", reverse: false },
  { id: 60, question: "我相信经过验证的做法。", dimension: "S", subDimension: "S-Traditional", reverse: false },
  { id: 61, question: "我喜欢打破常规。", dimension: "N", subDimension: "N-Original", reverse: false },
  { id: 62, question: "我倾向于遵循既定规则。", dimension: "S", subDimension: "S-Traditional", reverse: false },
  { id: 63, question: "我喜欢寻找新的解决方案。", dimension: "N", subDimension: "N-Original", reverse: false },
  { id: 64, question: "我认为稳定很重要。", dimension: "S", subDimension: "S-Traditional", reverse: false },

  // S/N 子维度5: 直觉 (65-72)
  { id: 65, question: "我相信看得见摸得着的证据。", dimension: "S", subDimension: "S-Experiential", reverse: false },
  { id: 66, question: "我相信直觉和预感。", dimension: "N", subDimension: "N-Theoretical", reverse: false },
  { id: 67, question: "我更依赖五感获得的信息。", dimension: "S", subDimension: "S-Experiential", reverse: false },
  { id: 68, question: "我善于洞察事物的本质。", dimension: "N", subDimension: "N-Theoretical", reverse: false },
  { id: 69, question: "我注重可观察的事实。", dimension: "S", subDimension: "S-Experiential", reverse: false },
  { id: 70, question: "我能看到事物之间的深层联系。", dimension: "N", subDimension: "N-Theoretical", reverse: false },
  { id: 71, question: "我相信实际体验。", dimension: "S", subDimension: "S-Experiential", reverse: false },
  { id: 72, question: "我对隐含的意义很敏感。", dimension: "N", subDimension: "N-Theoretical", reverse: false },

  // T/F 维度 - 36题 (73-108)
  // T/F 子维度1: 决策方式 (73-79)
  { id: 73, question: "我更依赖逻辑分析做决定。", dimension: "T", subDimension: "T-Logical", reverse: false },
  { id: 74, question: "我更依赖个人价值观做决定。", dimension: "F", subDimension: "F-Empathetic", reverse: false },
  { id: 75, question: "我注重客观的标准。", dimension: "T", subDimension: "T-Logical", reverse: false },
  { id: 76, question: "我注重人际和谐。", dimension: "F", subDimension: "F-Empathetic", reverse: false },
  { id: 77, question: "我倾向于理性分析。", dimension: "T", subDimension: "T-Logical", reverse: false },
  { id: 78, question: "我很容易理解他人的感受。", dimension: "F", subDimension: "F-Empathetic", reverse: false },
  { id: 79, question: "我认为公正很重要。", dimension: "T", subDimension: "T-Logical", reverse: false },

  // T/F 子维度2: 批判性 (80-86)
  { id: 80, question: "我倾向于指出问题和错误。", dimension: "T", subDimension: "T-Reasonable", reverse: false },
  { id: 81, question: "我倾向于关注积极的方面。", dimension: "F", subDimension: "F-Compassionate", reverse: false },
  { id: 82, question: "我喜欢进行批判性分析。", dimension: "T", subDimension: "T-Reasonable", reverse: false },
  { id: 83, question: "我很在意他人的感受。", dimension: "F", subDimension: "F-Compassionate", reverse: false },
  { id: 84, question: "我认为真相比感情更重要。", dimension: "T", subDimension: "T-Reasonable", reverse: false },
  { id: 85, question: "我容易对他人产生同情。", dimension: "F", subDimension: "F-Compassionate", reverse: false },
  { id: 86, question: "我更注重准确性。", dimension: "T", subDimension: "T-Reasonable", reverse: false },

  // T/F 子维度3: 客观性 (87-93)
  { id: 87, question: "我保持客观和超然的态度。", dimension: "T", subDimension: "T-Questioning", reverse: false },
  { id: 88, question: "我很容易与他人建立情感联系。", dimension: "F", subDimension: "F-Accommodating", reverse: false },
  { id: 89, question: "我倾向于质疑和验证。", dimension: "T", subDimension: "T-Questioning", reverse: false },
  { id: 90, question: "我倾向于接纳和理解。", dimension: "F", subDimension: "F-Accommodating", reverse: false },
  { id: 91, question: "我认为分析很重要。", dimension: "T", subDimension: "T-Questioning", reverse: false },
  { id: 92, question: "我善于体察他人的需求。", dimension: "F", subDimension: "F-Accommodating", reverse: false },
  { id: 93, question: "我更看重能力和效率。", dimension: "T", subDimension: "T-Questioning", reverse: false },

  // T/F 子维度4: 坦率度 (94-100)
  { id: 94, question: "我会直接指出问题。", dimension: "T", subDimension: "T-Critical", reverse: false },
  { id: 95, question: "我会委婉地表达意见。", dimension: "F", subDimension: "F-Accepting", reverse: false },
  { id: 96, question: "我认为坦率很重要。", dimension: "T", subDimension: "T-Critical", reverse: false },
  { id: 97, question: "我注重维护他人的面子。", dimension: "F", subDimension: "F-Accepting", reverse: false },
  { id: 98, question: "我会直言不讳地表达观点。", dimension: "T", subDimension: "T-Critical", reverse: false },
  { id: 99, question: "我倾向于避免冲突。", dimension: "F", subDimension: "F-Accepting", reverse: false },
  { id: 100, question: "我认为诚实胜于圆滑。", dimension: "T", subDimension: "T-Critical", reverse: false },

  // T/F 子维度5: 关注点 (101-108)
  { id: 101, question: "我更关注任务的完成。", dimension: "T", subDimension: "T-Tough", reverse: false },
  { id: 102, question: "我更关注人际关系。", dimension: "F", subDimension: "F-Tender", reverse: false },
  { id: 103, question: "我注重结果和成就。", dimension: "T", subDimension: "T-Tough", reverse: false },
  { id: 104, question: "我注重过程和体验。", dimension: "F", subDimension: "F-Tender", reverse: false },
  { id: 105, question: "我认为效率很重要。", dimension: "T", subDimension: "T-Tough", reverse: false },
  { id: 106, question: "我喜欢帮助他人成长。", dimension: "F", subDimension: "F-Tender", reverse: false },
  { id: 107, question: "我更看重原则。", dimension: "T", subDimension: "T-Tough", reverse: false },
  { id: 108, question: "我容易被感人的故事打动。", dimension: "F", subDimension: "F-Tender", reverse: false },

  // J/P 维度 - 36题 (109-144)
  // J/P 子维度1: 计划性 (109-115)
  { id: 109, question: "我喜欢提前计划和安排。", dimension: "J", subDimension: "J-Systematic", reverse: false },
  { id: 110, question: "我喜欢随机应变。", dimension: "P", subDimension: "P-Casual", reverse: false },
  { id: 111, question: "我倾向于制定详细计划。", dimension: "J", subDimension: "J-Systematic", reverse: false },
  { id: 112, question: "我喜欢保持灵活性。", dimension: "P", subDimension: "P-Casual", reverse: false },
  { id: 113, question: "我需要明确的时间表。", dimension: "J", subDimension: "J-Systematic", reverse: false },
  { id: 114, question: "我喜欢顺其自然。", dimension: "P", subDimension: "P-Casual", reverse: false },
  { id: 115, question: "我喜欢有条不紊地做事。", dimension: "J", subDimension: "J-Systematic", reverse: false },

  // J/P 子维度2: 决断性 (116-122)
  { id: 116, question: "我倾向于快速做出决定。", dimension: "J", subDimension: "J-Planful", reverse: false },
  { id: 117, question: "我喜欢保持选项开放。", dimension: "P", subDimension: "P-Open-ended", reverse: false },
  { id: 118, question: "我喜欢得出明确的结论。", dimension: "J", subDimension: "J-Planful", reverse: false },
  { id: 119, question: "我倾向于推迟决定。", dimension: "P", subDimension: "P-Open-ended", reverse: false },
  { id: 120, question: "我不喜欢悬而未决的问题。", dimension: "J", subDimension: "J-Planful", reverse: false },
  { id: 121, question: "我喜欢探索更多可能性。", dimension: "P", subDimension: "P-Open-ended", reverse: false },
  { id: 122, question: "我喜欢有定论。", dimension: "J", subDimension: "J-Planful", reverse: false },

  // J/P 子维度3: 时间管理 (123-129)
  { id: 123, question: "我倾向于提前完成任务。", dimension: "J", subDimension: "J-Early Starting", reverse: false },
  { id: 124, question: "我在截止日期前工作得更好。", dimension: "P", subDimension: "P-Pressure-prompted", reverse: false },
  { id: 125, question: "我不喜欢拖延。", dimension: "J", subDimension: "J-Early Starting", reverse: false },
  { id: 126, question: "我倾向于最后冲刺。", dimension: "P", subDimension: "P-Pressure-prompted", reverse: false },
  { id: 127, question: "我喜欢按时完成任务。", dimension: "J", subDimension: "J-Early Starting", reverse: false },
  { id: 128, question: "时间压力能激发我的创造力。", dimension: "P", subDimension: "P-Pressure-prompted", reverse: false },
  { id: 129, question: "我会提前准备。", dimension: "J", subDimension: "J-Early Starting", reverse: false },

  // J/P 子维度4: 结构性 (130-136)
  { id: 130, question: "我喜欢有明确的规则和结构。", dimension: "J", subDimension: "J-Scheduled", reverse: false },
  { id: 131, question: "我喜欢自由和弹性。", dimension: "P", subDimension: "P-Spontaneous", reverse: false },
  { id: 132, question: "我喜欢遵循既定程序。", dimension: "J", subDimension: "J-Scheduled", reverse: false },
  { id: 133, question: "我喜欢即兴发挥。", dimension: "P", subDimension: "P-Spontaneous", reverse: false },
  { id: 134, question: "我需要明确的指导。", dimension: "J", subDimension: "J-Scheduled", reverse: false },
  { id: 135, question: "我适应变化很快。", dimension: "P", subDimension: "P-Spontaneous", reverse: false },
  { id: 136, question: "我喜欢有序的环境。", dimension: "J", subDimension: "J-Scheduled", reverse: false },

  // J/P 子维度5: 生活方式 (137-144)
  { id: 137, question: "我喜欢整洁有序的生活空间。", dimension: "J", subDimension: "J-Methodical", reverse: false },
  { id: 138, question: "我不介意有点混乱。", dimension: "P", subDimension: "P-Emergent", reverse: false },
  { id: 139, question: "我喜欢把事情安排得井井有条。", dimension: "J", subDimension: "J-Methodical", reverse: false },
  { id: 140, question: "我喜欢保持开放和灵活。", dimension: "P", subDimension: "P-Emergent", reverse: false },
  { id: 141, question: "我会系统地处理事务。", dimension: "J", subDimension: "J-Methodical", reverse: false },
  { id: 142, question: "我喜欢探索新的可能性。", dimension: "P", subDimension: "P-Emergent", reverse: false },
  { id: 143, question: "我喜欢事先知道计划。", dimension: "J", subDimension: "J-Methodical", reverse: false },
  { id: 144, question: "我喜欢惊喜和不确定性。", dimension: "P", subDimension: "P-Emergent", reverse: false },
];

// 娱乐版题库 - 50道题（精选）
export const funQuestions = [
  // E/I 维度 (1-12)
  { id: 1, question: "周末你更喜欢和朋友出去玩还是在家休息？", dimension: "E", reverse: false },
  { id: 2, question: "长时间社交后你会感到疲惫吗？", dimension: "I", reverse: false },
  { id: 3, question: "你在聚会上通常是话题的中心吗？", dimension: "E", reverse: false },
  { id: 4, question: "你更喜欢深度交流而非闲聊吗？", dimension: "I", reverse: false },
  { id: 5, question: "你很容易和陌生人聊天吗？", dimension: "E", reverse: false },
  { id: 6, question: "你需要独处时间来充电吗？", dimension: "I", reverse: false },
  { id: 7, question: "你喜欢成为关注的焦点吗？", dimension: "E", reverse: false },
  { id: 8, question: "你倾向于先思考再说话吗？", dimension: "I", reverse: false },
  { id: 9, question: "你有很多朋友吗？", dimension: "E", reverse: false },
  { id: 10, question: "你更喜欢一对一的交往吗？", dimension: "I", reverse: false },
  { id: 11, question: "你在团队中很活跃吗？", dimension: "E", reverse: false },
  { id: 12, question: "你喜欢安静的环境吗？", dimension: "I", reverse: false },

  // S/N 维度 (13-25)
  { id: 13, question: "你更相信实际经验还是直觉？", dimension: "S", reverse: false },
  { id: 14, question: "你经常思考未来的可能性吗？", dimension: "N", reverse: false },
  { id: 15, question: "你注重细节吗？", dimension: "S", reverse: false },
  { id: 16, question: "你喜欢抽象的概念吗？", dimension: "N", reverse: false },
  { id: 17, question: "你更关注现实情况吗？", dimension: "S", reverse: false },
  { id: 18, question: "你富有想象力吗？", dimension: "N", reverse: false },
  { id: 19, question: "你喜欢实用的东西吗？", dimension: "S", reverse: false },
  { id: 20, question: "你喜欢探索新想法吗？", dimension: "N", reverse: false },
  { id: 21, question: "你相信眼见为实吗？", dimension: "S", reverse: false },
  { id: 22, question: "你相信第六感吗？", dimension: "N", reverse: false },
  { id: 23, question: "你喜欢按部就班做事吗？", dimension: "S", reverse: false },
  { id: 24, question: "你喜欢创新吗？", dimension: "N", reverse: false },
  { id: 25, question: "你更关注事实而非可能性吗？", dimension: "S", reverse: false },

  // T/F 维度 (26-37)
  { id: 26, question: "做决定时你更依赖逻辑还是感觉？", dimension: "T", reverse: false },
  { id: 27, question: "你很在意别人的感受吗？", dimension: "F", reverse: false },
  { id: 28, question: "你认为公平比和谐重要吗？", dimension: "T", reverse: false },
  { id: 29, question: "你容易被感动吗？", dimension: "F", reverse: false },
  { id: 30, question: "你更看重事实还是人情？", dimension: "T", reverse: false },
  { id: 31, question: "你喜欢帮助他人吗？", dimension: "F", reverse: false },
  { id: 32, question: "你倾向于客观分析吗？", dimension: "T", reverse: false },
  { id: 33, question: "你很能理解他人吗？", dimension: "F", reverse: false },
  { id: 34, question: "你认为真相很重要吗？", dimension: "T", reverse: false },
  { id: 35, question: "你重视人际和谐吗？", dimension: "F", reverse: false },
  { id: 36, question: "你更注重效率吗？", dimension: "T", reverse: false },
  { id: 37, question: "你喜欢鼓励他人吗？", dimension: "F", reverse: false },

  // J/P 维度 (38-50)
  { id: 38, question: "你喜欢提前计划吗？", dimension: "J", reverse: false },
  { id: 39, question: "你喜欢随机应变吗？", dimension: "P", reverse: false },
  { id: 40, question: "你会提前完成任务吗？", dimension: "J", reverse: false },
  { id: 41, question: "你在截止日期前才开始工作吗？", dimension: "P", reverse: false },
  { id: 42, question: "你喜欢有条理的生活吗？", dimension: "J", reverse: false },
  { id: 43, question: "你适应变化很快吗？", dimension: "P", reverse: false },
  { id: 44, question: "你会列待办事项清单吗？", dimension: "J", reverse: false },
  { id: 45, question: "你喜欢即兴发挥吗？", dimension: "P", reverse: false },
  { id: 46, question: "你的空间整洁有序吗？", dimension: "J", reverse: false },
  { id: 47, question: "你不介意有点混乱吗？", dimension: "P", reverse: false },
  { id: 48, question: "你喜欢按计划行事吗？", dimension: "J", reverse: false },
  { id: 49, question: "你喜欢保持灵活性吗？", dimension: "P", reverse: false },
  { id: 50, question: "你需要明确的目标吗？", dimension: "J", reverse: false },
];

// 答案选项（5级量表）
export const answerOptions = [
  { text: "非常不同意", value: -2 },
  { text: "不同意", value: -1 },
  { text: "中立", value: 0 },
  { text: "同意", value: 1 },
  { text: "非常同意", value: 2 },
];

// 获取指定类型的题库
export const getQuestions = (type) => {
  switch (type) {
    case 'step1':
      return step1Questions;
    case 'step2':
      return step2Questions;
    case 'fun':
      return funQuestions;
    default:
      return [];
  }
};

// 获取题库名称
export const getTestName = (type) => {
  switch (type) {
    case 'step1':
      return 'Step I 标准版';
    case 'step2':
      return 'Step II 进阶版';
    case 'fun':
      return '娱乐版';
    default:
      return '';
  }
};

