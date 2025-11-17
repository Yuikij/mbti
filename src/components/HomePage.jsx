import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getTestProgress, clearTestProgress } from '../utils/storage';
import { getTestName } from '../data/questions';

function HomePage() {
  const [savedProgress, setSavedProgress] = useState(null);

  useEffect(() => {
    const progress = getTestProgress();
    if (progress) {
      setSavedProgress(progress);
    }
  }, []);

  const handleClearProgress = () => {
    if (window.confirm('确定要清除保存的进度吗？此操作无法恢复。')) {
      clearTestProgress();
      setSavedProgress(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-16">
          {/* Logo/Brand */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">MBTI 人格测评</h1>
                <p className="text-sm text-gray-500">Myers-Briggs Type Indicator</p>
              </div>
            </div>
          </div>

          {/* Saved Progress Alert */}
          {savedProgress && (
            <div className="max-w-2xl mx-auto mb-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-900 mb-2">
                    您有未完成的 {getTestName(savedProgress.type)} 测试（已完成 {Object.keys(savedProgress.answers || {}).length} 题）
                  </p>
                  <div className="flex gap-2">
                    <Link
                      to={`/test/${savedProgress.type}`}
                      className="text-sm font-medium text-blue-700 hover:text-blue-800 underline"
                    >
                      继续测试
                    </Link>
                    <button
                      onClick={handleClearProgress}
                      className="text-sm font-medium text-gray-600 hover:text-gray-700"
                    >
                      清除进度
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Intro */}
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              发现你的性格类型
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              基于心理学理论的标准化人格测评工具，帮助你深入了解自己的性格特质、优势及发展方向
            </p>
          </div>
        </div>
      </div>

      {/* Test Options */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Step I */}
          <Link to="/test/step1" className="group">
            <div className="bg-white rounded-xl border border-gray-200 p-6 h-full transition-all hover:border-blue-300 hover:shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <span className="px-2.5 py-0.5 text-xs font-medium bg-blue-100 text-blue-700 rounded">标准版</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Step I 测评</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                测试四个核心维度，确定你的16型人格类型。适合首次测评或快速了解自己的用户。
              </p>
              <div className="flex items-center text-sm text-gray-500 space-x-4">
                <span>93 道题</span>
                <span>•</span>
                <span>约 15 分钟</span>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <span className="text-blue-600 font-medium text-sm group-hover:text-blue-700">
                  开始测试 →
                </span>
              </div>
            </div>
          </Link>

          {/* Step II */}
          <Link to="/test/step2" className="group">
            <div className="bg-white rounded-xl border-2 border-blue-600 p-6 h-full transition-all hover:shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16"></div>
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <span className="px-2.5 py-0.5 text-xs font-medium bg-blue-600 text-white rounded">推荐</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Step II 测评</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  深度分析20个子维度，提供更精准的性格画像和发展建议。适合需要深入了解的用户。
                </p>
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <span>144 道题</span>
                  <span>•</span>
                  <span>约 25 分钟</span>
                </div>
                <div className="mt-4 pt-4 border-t border-blue-100">
                  <span className="text-blue-600 font-semibold text-sm group-hover:text-blue-700">
                    开始测试 →
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Fun Version */}
          <Link to="/test/fun" className="group">
            <div className="bg-white rounded-xl border border-gray-200 p-6 h-full transition-all hover:border-green-300 hover:shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded">快速版</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">娱乐测评</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                精选题目快速测评，用更短的时间获得基本的性格类型判断。适合时间有限的用户。
              </p>
              <div className="flex items-center text-sm text-gray-500 space-x-4">
                <span>50 道题</span>
                <span>•</span>
                <span>约 8 分钟</span>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <span className="text-green-600 font-medium text-sm group-hover:text-green-700">
                  开始测试 →
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">隐私保护</h4>
            <p className="text-sm text-gray-600">所有数据仅保存在本地，不会上传服务器</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">科学可靠</h4>
            <p className="text-sm text-gray-600">基于MBTI理论，题目经过专业设计</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-orange-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">进度保存</h4>
            <p className="text-sm text-gray-600">随时暂停，下次继续，不会丢失进度</p>
          </div>
        </div>

        {/* History Link */}
        <div className="text-center">
          <Link
            to="/history"
            className="inline-flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            查看测试历史
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <p className="text-center text-sm text-gray-500">
            MBTI® 是 Myers-Briggs Type Indicator 的注册商标<br />
            本测试仅供参考，不能替代专业心理咨询
          </p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
