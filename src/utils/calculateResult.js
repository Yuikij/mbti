// MBTI 结果计算逻辑

import { getPersonality } from '../data/personalities';

/**
 * 计算 Step I 测试结果
 * @param {Object} answers - 答案对象 {questionId: value}
 * @param {Array} questions - 题目数组
 * @returns {Object} 测试结果
 */
export const calculateStep1Result = (answers, questions) => {
  // 初始化四个维度的得分
  const scores = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  // 计算每个维度的得分
  questions.forEach((question) => {
    const answer = answers[question.id];
    if (answer !== undefined) {
      const dimension = question.dimension;
      scores[dimension] += answer;
    }
  });

  // 确定每个维度的倾向
  const E_I = scores.E > scores.I ? 'E' : 'I';
  const S_N = scores.S > scores.N ? 'S' : 'N';
  const T_F = scores.T > scores.F ? 'T' : 'F';
  const J_P = scores.J > scores.P ? 'J' : 'P';

  // 计算每个维度的百分比（0-100）
  const totalE_I = Math.abs(scores.E) + Math.abs(scores.I);
  const totalS_N = Math.abs(scores.S) + Math.abs(scores.N);
  const totalT_F = Math.abs(scores.T) + Math.abs(scores.F);
  const totalJ_P = Math.abs(scores.J) + Math.abs(scores.P);

  const percentages = {
    E_I: totalE_I > 0 ? Math.round((Math.abs(scores[E_I]) / totalE_I) * 100) : 50,
    S_N: totalS_N > 0 ? Math.round((Math.abs(scores[S_N]) / totalS_N) * 100) : 50,
    T_F: totalT_F > 0 ? Math.round((Math.abs(scores[T_F]) / totalT_F) * 100) : 50,
    J_P: totalJ_P > 0 ? Math.round((Math.abs(scores[J_P]) / totalJ_P) * 100) : 50,
  };

  // 获取人格类型
  const type = `${E_I}${S_N}${T_F}${J_P}`;
  const personality = getPersonality(type);

  return {
    type,
    dimensions: {
      E_I: { letter: E_I, percentage: percentages.E_I, score: scores[E_I] },
      S_N: { letter: S_N, percentage: percentages.S_N, score: scores[S_N] },
      T_F: { letter: T_F, percentage: percentages.T_F, score: scores[T_F] },
      J_P: { letter: J_P, percentage: percentages.J_P, score: scores[J_P] },
    },
    rawScores: scores,
    personality,
    testType: 'step1',
  };
};

/**
 * 计算 Step II 测试结果
 * @param {Object} answers - 答案对象
 * @param {Array} questions - 题目数组
 * @returns {Object} 测试结果
 */
export const calculateStep2Result = (answers, questions) => {
  // 首先计算主维度（与 Step I 相同）
  const scores = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  // 计算子维度得分
  const subDimensionScores = {};

  questions.forEach((question) => {
    const answer = answers[question.id];
    if (answer !== undefined) {
      const dimension = question.dimension;
      scores[dimension] += answer;

      // 计算子维度得分
      if (question.subDimension) {
        if (!subDimensionScores[question.subDimension]) {
          subDimensionScores[question.subDimension] = 0;
        }
        subDimensionScores[question.subDimension] += answer;
      }
    }
  });

  // 确定主维度
  const E_I = scores.E > scores.I ? 'E' : 'I';
  const S_N = scores.S > scores.N ? 'S' : 'N';
  const T_F = scores.T > scores.F ? 'T' : 'F';
  const J_P = scores.J > scores.P ? 'J' : 'P';

  // 计算主维度百分比
  const totalE_I = Math.abs(scores.E) + Math.abs(scores.I);
  const totalS_N = Math.abs(scores.S) + Math.abs(scores.N);
  const totalT_F = Math.abs(scores.T) + Math.abs(scores.F);
  const totalJ_P = Math.abs(scores.J) + Math.abs(scores.P);

  const percentages = {
    E_I: totalE_I > 0 ? Math.round((Math.abs(scores[E_I]) / totalE_I) * 100) : 50,
    S_N: totalS_N > 0 ? Math.round((Math.abs(scores[S_N]) / totalS_N) * 100) : 50,
    T_F: totalT_F > 0 ? Math.round((Math.abs(scores[T_F]) / totalT_F) * 100) : 50,
    J_P: totalJ_P > 0 ? Math.round((Math.abs(scores[J_P]) / totalJ_P) * 100) : 50,
  };

  // 获取人格类型
  const type = `${E_I}${S_N}${T_F}${J_P}`;
  const personality = getPersonality(type);

  // 处理子维度数据
  const subDimensions = processSubDimensions(subDimensionScores);

  return {
    type,
    dimensions: {
      E_I: { letter: E_I, percentage: percentages.E_I, score: scores[E_I] },
      S_N: { letter: S_N, percentage: percentages.S_N, score: scores[S_N] },
      T_F: { letter: T_F, percentage: percentages.T_F, score: scores[T_F] },
      J_P: { letter: J_P, percentage: percentages.J_P, score: scores[J_P] },
    },
    rawScores: scores,
    subDimensions,
    personality,
    testType: 'step2',
  };
};

/**
 * 处理子维度数据
 * @param {Object} subDimensionScores - 子维度得分
 * @returns {Object} 处理后的子维度数据
 */
const processSubDimensions = (subDimensionScores) => {
  const subDimensions = {
    'E/I': [],
    'S/N': [],
    'T/F': [],
    'J/P': [],
  };

  // 子维度名称映射
  const subDimensionNames = {
    'E-Initiative': { name: '主动性', category: 'E/I' },
    'I-Receptive': { name: '接纳性', category: 'E/I' },
    'E-Expressive': { name: '表达性', category: 'E/I' },
    'I-Contained': { name: '内敛性', category: 'E/I' },
    'E-Gregarious': { name: '社交性', category: 'E/I' },
    'I-Intimate': { name: '亲密性', category: 'E/I' },
    'E-Enthusiastic': { name: '热情度', category: 'E/I' },
    'I-Quiet': { name: '平静度', category: 'E/I' },
    'E-Active': { name: '参与度', category: 'E/I' },
    'I-Reflective': { name: '反思性', category: 'E/I' },

    'S-Concrete': { name: '具体性', category: 'S/N' },
    'N-Abstract': { name: '抽象性', category: 'S/N' },
    'S-Realistic': { name: '现实性', category: 'S/N' },
    'N-Imaginative': { name: '想象力', category: 'S/N' },
    'S-Practical': { name: '实用性', category: 'S/N' },
    'N-Conceptual': { name: '概念性', category: 'S/N' },
    'S-Traditional': { name: '传统性', category: 'S/N' },
    'N-Original': { name: '创新性', category: 'S/N' },
    'S-Experiential': { name: '经验性', category: 'S/N' },
    'N-Theoretical': { name: '理论性', category: 'S/N' },

    'T-Logical': { name: '逻辑性', category: 'T/F' },
    'F-Empathetic': { name: '共情性', category: 'T/F' },
    'T-Reasonable': { name: '理性度', category: 'T/F' },
    'F-Compassionate': { name: '同情心', category: 'T/F' },
    'T-Questioning': { name: '质疑性', category: 'T/F' },
    'F-Accommodating': { name: '包容性', category: 'T/F' },
    'T-Critical': { name: '批判性', category: 'T/F' },
    'F-Accepting': { name: '接纳性', category: 'T/F' },
    'T-Tough': { name: '坚韧性', category: 'T/F' },
    'F-Tender': { name: '温柔性', category: 'T/F' },

    'J-Systematic': { name: '系统性', category: 'J/P' },
    'P-Casual': { name: '随意性', category: 'J/P' },
    'J-Planful': { name: '计划性', category: 'J/P' },
    'P-Open-ended': { name: '开放性', category: 'J/P' },
    'J-Early Starting': { name: '提前性', category: 'J/P' },
    'P-Pressure-prompted': { name: '压力驱动', category: 'J/P' },
    'J-Scheduled': { name: '结构性', category: 'J/P' },
    'P-Spontaneous': { name: '自发性', category: 'J/P' },
    'J-Methodical': { name: '方法性', category: 'J/P' },
    'P-Emergent': { name: '应变性', category: 'J/P' },
  };

  // 整理子维度数据
  Object.keys(subDimensionScores).forEach((key) => {
    const info = subDimensionNames[key];
    if (info) {
      subDimensions[info.category].push({
        id: key,
        name: info.name,
        score: subDimensionScores[key],
        normalizedScore: normalizeScore(subDimensionScores[key]),
      });
    }
  });

  return subDimensions;
};

/**
 * 标准化分数（将原始分数转换为 0-100 的范围）
 * @param {number} score - 原始分数
 * @returns {number} 标准化后的分数
 */
const normalizeScore = (score) => {
  // 假设每个子维度有7道题，分数范围是 -14 到 +14
  const maxScore = 14;
  const minScore = -14;
  return Math.round(((score - minScore) / (maxScore - minScore)) * 100);
};

/**
 * 计算娱乐版测试结果
 * @param {Object} answers - 答案对象
 * @param {Array} questions - 题目数组
 * @returns {Object} 测试结果
 */
export const calculateFunResult = (answers, questions) => {
  // 娱乐版使用与 Step I 相同的算法，但题目更少
  return {
    ...calculateStep1Result(answers, questions),
    testType: 'fun',
  };
};

/**
 * 根据测试类型计算结果
 * @param {string} testType - 测试类型
 * @param {Object} answers - 答案对象
 * @param {Array} questions - 题目数组
 * @returns {Object} 测试结果
 */
export const calculateResult = (testType, answers, questions) => {
  switch (testType) {
    case 'step1':
      return calculateStep1Result(answers, questions);
    case 'step2':
      return calculateStep2Result(answers, questions);
    case 'fun':
      return calculateFunResult(answers, questions);
    default:
      throw new Error(`Unknown test type: ${testType}`);
  }
};

/**
 * 获取维度名称
 */
export const getDimensionName = (dimension) => {
  const names = {
    E: '外向',
    I: '内向',
    S: '实感',
    N: '直觉',
    T: '思考',
    F: '情感',
    J: '判断',
    P: '知觉',
  };
  return names[dimension] || dimension;
};

/**
 * 获取维度对名称
 */
export const getDimensionPairName = (pair) => {
  const names = {
    'E_I': '能量来源',
    'S_N': '信息接收',
    'T_F': '决策方式',
    'J_P': '生活方式',
  };
  return names[pair] || pair;
};

