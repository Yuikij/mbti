import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTestHistory, deleteTestResult, clearTestHistory } from '../utils/storage';

function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const data = getTestHistory();
    setHistory(data);
  };

  const handleDelete = (id) => {
    if (window.confirm('确定要删除这条测试记录吗？')) {
      deleteTestResult(id);
      loadHistory();
    }
  };

  const handleClearAll = () => {
    setShowConfirmClear(true);
  };

  const confirmClearAll = () => {
    clearTestHistory();
    setHistory([]);
    setShowConfirmClear(false);
  };

  const cancelClearAll = () => {
    setShowConfirmClear(false);
  };

  const getTestTypeName = (testType) => {
    switch (testType) {
      case 'step1':
        return 'Step I 标准版';
      case 'step2':
        return 'Step II 进阶版';
      case 'fun':
        return '娱乐版';
      default:
        return testType;
    }
  };

  const getTypeColor = (type) => {
    // 根据第一个字母设置颜色
    const colors = {
      I: 'from-blue-500 to-blue-600',
      E: 'from-red-500 to-red-600',
    };
    return colors[type[0]] || 'from-gray-500 to-gray-600';
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            <span className="mr-2">←</span>
            返回首页
          </Link>
          
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">测试历史</h1>
              <p className="text-gray-600">查看和管理您的所有MBTI测试记录</p>
            </div>
            {history.length > 0 && (
              <button
                onClick={handleClearAll}
                className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
              >
                清空所有记录
              </button>
            )}
          </div>
        </div>

        {/* History List */}
        {history.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">暂无测试记录</h2>
            <p className="text-gray-600 mb-8">
              您还没有完成任何测试，快去开始您的第一次MBTI测试吧！
            </p>
            <Link
              to="/"
              className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              开始测试
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {history.map((record) => (
              <div
                key={record.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  {/* Left Side - Type and Info */}
                  <div className="flex items-center mb-4 md:mb-0">
                    <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${getTypeColor(record.type)} flex items-center justify-center text-white text-3xl font-bold mr-6 shadow-lg`}>
                      {record.type}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-1">
                        {record.personality?.name || record.type}
                      </h3>
                      <p className="text-gray-600 mb-2">
                        {record.personality?.nickname || ''}
                      </p>
                      <div className="flex flex-wrap gap-2 text-sm">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold">
                          {getTestTypeName(record.testType)}
                        </span>
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                          {new Date(record.timestamp).toLocaleDateString('zh-CN')}
                        </span>
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                          {new Date(record.timestamp).toLocaleTimeString('zh-CN', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Dimensions and Actions */}
                  <div className="flex flex-col items-end">
                    {/* Dimension Pills */}
                    <div className="flex gap-2 mb-4">
                      {Object.keys(record.dimensions).map((key) => {
                        const dim = record.dimensions[key];
                        return (
                          <div
                            key={key}
                            className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg"
                          >
                            <div className="text-xs text-gray-600 text-center">
                              {key.replace('_', '/')}
                            </div>
                            <div className="text-lg font-bold text-purple-700 text-center">
                              {dim.letter}
                            </div>
                            <div className="text-xs text-gray-600 text-center">
                              {dim.percentage}%
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <Link
                        to={`/result/${record.id}`}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                      >
                        查看详情
                      </Link>
                      <button
                        onClick={() => handleDelete(record.id)}
                        className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
                      >
                        删除
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Statistics */}
        {history.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">统计信息</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-3xl font-bold text-blue-600">{history.length}</div>
                <div className="text-sm text-gray-600 mt-1">总测试次数</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-3xl font-bold text-purple-600">
                  {history.filter(h => h.testType === 'step2').length}
                </div>
                <div className="text-sm text-gray-600 mt-1">Step II 测试</div>
              </div>
              <div className="text-center p-4 bg-pink-50 rounded-xl">
                <div className="text-3xl font-bold text-pink-600">
                  {history.filter(h => h.testType === 'step1').length}
                </div>
                <div className="text-sm text-gray-600 mt-1">Step I 测试</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-3xl font-bold text-green-600">
                  {history.filter(h => h.testType === 'fun').length}
                </div>
                <div className="text-sm text-gray-600 mt-1">娱乐版测试</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Clear All Confirmation Modal */}
      {showConfirmClear && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">确认清空所有记录？</h3>
            <p className="text-gray-600 mb-6">
              此操作将删除所有测试历史记录，且无法恢复。确定要继续吗？
            </p>
            <div className="flex space-x-4">
              <button
                onClick={cancelClearAll}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
              >
                取消
              </button>
              <button
                onClick={confirmClearAll}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
              >
                确认清空
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HistoryPage;
