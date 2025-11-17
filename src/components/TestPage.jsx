import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getQuestions, getTestName, answerOptions } from '../data/questions';
import { saveTestProgress, getTestProgress, clearTestProgress } from '../utils/storage';
import { calculateResult } from '../utils/calculateResult';
import { saveTestResult } from '../utils/storage';

function TestPage() {
  const { type } = useParams();
  const navigate = useNavigate();
  const questions = getQuestions(type);
  const testName = getTestName(type);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showConfirmExit, setShowConfirmExit] = useState(false);
  const [showQuestionList, setShowQuestionList] = useState(false);

  // 加载保存的进度
  useEffect(() => {
    const progress = getTestProgress();
    if (progress && progress.type === type) {
      setCurrentQuestion(progress.currentQuestion);
      setAnswers(progress.answers);
    }
  }, [type]);

  // 保存进度
  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      saveTestProgress(type, answers, currentQuestion);
    }
  }, [answers, currentQuestion, type]);

  const handleAnswer = (value) => {
    const newAnswers = {
      ...answers,
      [questions[currentQuestion].id]: value,
    };
    setAnswers(newAnswers);

    // 自动跳转到下一题
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 150);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleSubmit = () => {
    // 检查是否所有题目都已回答
    const unansweredCount = questions.filter(q => answers[q.id] === undefined).length;
    
    if (unansweredCount > 0) {
      alert(`还有 ${unansweredCount} 道题未回答，请完成所有题目后再提交。`);
      return;
    }

    // 计算结果
    const result = calculateResult(type, answers, questions);
    
    // 保存结果
    const resultId = saveTestResult(result);
    
    // 清除进度
    clearTestProgress();
    
    // 跳转到结果页面
    navigate(`/result/${resultId}`);
  };

  const handleExit = () => {
    setShowConfirmExit(true);
  };

  const confirmExit = (clearProgress = false) => {
    if (clearProgress) {
      clearTestProgress();
    }
    navigate('/');
  };

  const cancelExit = () => {
    setShowConfirmExit(false);
  };

  const handleJumpToQuestion = (index) => {
    setCurrentQuestion(index);
    setShowQuestionList(false);
  };

  const toggleQuestionList = () => {
    setShowQuestionList(!showQuestionList);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;
  const currentAnswer = answers[questions[currentQuestion]?.id];

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">测试类型不存在</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="flex gap-6">
          {/* Left Sidebar - Question List (Desktop) */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 p-4 sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">答题卡</h3>
              <div className="grid grid-cols-5 gap-2">
                {questions.map((question, index) => {
                  const isAnswered = answers[question.id] !== undefined;
                  const isCurrent = index === currentQuestion;
                  return (
                    <button
                      key={question.id}
                      onClick={() => handleJumpToQuestion(index)}
                      className={`aspect-square rounded flex items-center justify-center text-sm font-medium transition-all ${
                        isCurrent
                          ? 'bg-blue-600 text-white ring-2 ring-blue-600 ring-offset-2'
                          : isAnswered
                          ? 'bg-green-100 text-green-800 hover:bg-green-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-blue-600"></div>
                  <span className="text-gray-600">当前</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-100 border border-green-200"></div>
                  <span className="text-gray-600">已答</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-gray-100"></div>
                  <span className="text-gray-600">未答</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">{testName}</h1>
                  <p className="text-sm text-gray-500 mt-1">第 {currentQuestion + 1} / {questions.length} 题</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={toggleQuestionList}
                    className="lg:hidden px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    答题卡
                  </button>
                  <button
                    onClick={handleExit}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    退出
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>已完成 {answeredCount} 题</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
              {/* Question Number Badge */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/90 text-sm font-medium">问题 {currentQuestion + 1}</span>
                  <span className="text-white/75 text-xs">{questions.length} 题中的第 {currentQuestion + 1} 题</span>
                </div>
              </div>

              {/* Question Text */}
              <div className="px-8 py-10">
                <h2 className="text-2xl font-semibold text-gray-900 leading-relaxed text-center mb-12">
                  {questions[currentQuestion].question}
                </h2>

                {/* Answer Options */}
                <div className="space-y-4 max-w-3xl mx-auto">
                  {answerOptions.map((option, index) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className={`group w-full p-5 rounded-xl transition-all duration-200 text-left relative ${
                        currentAnswer === option.value
                          ? 'bg-blue-600 border-2 border-blue-600 shadow-lg shadow-blue-100'
                          : 'bg-white border-2 border-gray-200 hover:border-blue-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center">
                        {/* Letter Label */}
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mr-4 font-semibold transition-colors ${
                          currentAnswer === option.value
                            ? 'bg-white/20 text-white'
                            : 'bg-gray-100 text-gray-600 group-hover:bg-blue-50 group-hover:text-blue-600'
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </div>
                        
                        {/* Option Text */}
                        <span className={`text-base flex-1 transition-colors ${
                          currentAnswer === option.value 
                            ? 'text-white font-medium' 
                            : 'text-gray-700 group-hover:text-gray-900'
                        }`}>
                          {option.text}
                        </span>

                        {/* Check Icon */}
                        {currentAnswer === option.value && (
                          <div className="ml-4 flex-shrink-0">
                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
                  currentQuestion === 0
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                上一题
              </button>

              {currentQuestion === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
                >
                  提交测试
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
                >
                  下一题
                </button>
              )}
            </div>

            {/* Tips */}
            <p className="text-center text-xs text-gray-500 mt-6">
              提示：进度会自动保存，您可以随时退出
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Question List Modal */}
      {showQuestionList && (
        <div className="fixed inset-0 bg-black/50 flex items-end lg:hidden z-50">
          <div className="bg-white rounded-t-2xl w-full max-h-[80vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">答题卡</h3>
              <button
                onClick={toggleQuestionList}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-6 gap-2 mb-4">
              {questions.map((question, index) => {
                const isAnswered = answers[question.id] !== undefined;
                const isCurrent = index === currentQuestion;
                return (
                  <button
                    key={question.id}
                    onClick={() => handleJumpToQuestion(index)}
                    className={`aspect-square rounded flex items-center justify-center text-sm font-medium transition-all ${
                      isCurrent
                        ? 'bg-blue-600 text-white'
                        : isAnswered
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-4 text-xs border-t border-gray-200 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-blue-600"></div>
                <span className="text-gray-600">当前</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-green-100"></div>
                <span className="text-gray-600">已答</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gray-100"></div>
                <span className="text-gray-600">未答</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showConfirmExit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">退出测试</h3>
            <p className="text-gray-600 mb-4 text-sm">
              您已完成 <span className="font-semibold text-gray-900">{answeredCount}</span> / {questions.length} 道题
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
              <p className="text-sm text-blue-900">
                💡 进度会自动保存，下次可以继续作答
              </p>
            </div>
            <div className="space-y-2">
              <button
                onClick={cancelExit}
                className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
              >
                继续测试
              </button>
              <button
                onClick={() => confirmExit(false)}
                className="w-full px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors"
              >
                保留进度并退出
              </button>
              <button
                onClick={() => confirmExit(true)}
                className="w-full px-4 py-2.5 text-red-600 text-sm font-medium hover:bg-red-50 rounded-lg transition-colors"
              >
                放弃进度并退出
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TestPage;
