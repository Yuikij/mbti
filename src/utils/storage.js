// LocalStorage 操作工具函数

const STORAGE_KEYS = {
  TEST_PROGRESS: 'mbti_test_progress',
  TEST_HISTORY: 'mbti_test_history',
};

// 保存测试进度
export const saveTestProgress = (type, answers, currentQuestion) => {
  const progress = {
    type,
    answers,
    currentQuestion,
    timestamp: Date.now(),
  };
  localStorage.setItem(STORAGE_KEYS.TEST_PROGRESS, JSON.stringify(progress));
};

// 获取测试进度
export const getTestProgress = () => {
  const data = localStorage.getItem(STORAGE_KEYS.TEST_PROGRESS);
  return data ? JSON.parse(data) : null;
};

// 清除测试进度
export const clearTestProgress = () => {
  localStorage.removeItem(STORAGE_KEYS.TEST_PROGRESS);
};

// 保存测试结果到历史
export const saveTestResult = (result) => {
  const history = getTestHistory();
  const newResult = {
    ...result,
    id: Date.now().toString(),
    timestamp: Date.now(),
  };
  history.unshift(newResult);
  localStorage.setItem(STORAGE_KEYS.TEST_HISTORY, JSON.stringify(history));
  return newResult.id;
};

// 获取测试历史
export const getTestHistory = () => {
  const data = localStorage.getItem(STORAGE_KEYS.TEST_HISTORY);
  return data ? JSON.parse(data) : [];
};

// 获取单个测试结果
export const getTestResult = (id) => {
  const history = getTestHistory();
  return history.find(item => item.id === id);
};

// 删除测试记录
export const deleteTestResult = (id) => {
  const history = getTestHistory();
  const filtered = history.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEYS.TEST_HISTORY, JSON.stringify(filtered));
};

// 清除所有历史记录
export const clearTestHistory = () => {
  localStorage.removeItem(STORAGE_KEYS.TEST_HISTORY);
};

