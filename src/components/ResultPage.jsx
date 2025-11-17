import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getTestResult } from '../utils/storage';
import { getDimensionName, getDimensionPairName } from '../utils/calculateResult';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

function ResultPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const testResult = getTestResult(id);
    if (testResult) {
      setResult(testResult);
    } else {
      // 如果找不到结果，返回首页
      navigate('/');
    }
  }, [id, navigate]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  const { type, dimensions, personality, testType, subDimensions } = result;

  // 准备维度数据用于图表
  const dimensionData = [
    {
      name: '外向/内向',
      [dimensions.E_I.letter === 'E' ? '外向' : '内向']: dimensions.E_I.percentage,
      fullMark: 100,
    },
    {
      name: '实感/直觉',
      [dimensions.S_N.letter === 'S' ? '实感' : '直觉']: dimensions.S_N.percentage,
      fullMark: 100,
    },
    {
      name: '思考/情感',
      [dimensions.T_F.letter === 'T' ? '思考' : '情感']: dimensions.T_F.percentage,
      fullMark: 100,
    },
    {
      name: '判断/知觉',
      [dimensions.J_P.letter === 'J' ? '判断' : '知觉']: dimensions.J_P.percentage,
      fullMark: 100,
    },
  ];

  // 准备子维度数据用于雷达图（仅Step II）
  const prepareRadarData = (subDimCategory) => {
    if (!subDimensions || !subDimensions[subDimCategory]) return [];
    return subDimensions[subDimCategory].map(sd => ({
      name: sd.name,
      value: sd.normalizedScore,
      fullMark: 100,
    }));
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: `我的MBTI人格类型是 ${type}`,
        text: `我是${personality.name}（${personality.nickname}）！`,
        url: url,
      }).catch(() => {
        copyToClipboard(url);
      });
    } else {
      copyToClipboard(url);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('链接已复制到剪贴板！');
    });
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-gray-50 print:bg-white print:py-0 print:px-0">
      <div className="max-w-4xl mx-auto print:max-w-none print:mx-0">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full text-sm font-semibold mb-4">
            {testType === 'step1' ? 'Step I 标准版' : testType === 'step2' ? 'Step II 进阶版' : '娱乐版'}
          </div>
          <h1 className="text-6xl font-bold text-gray-800 mb-2">{type}</h1>
          <h2 className="text-3xl text-gray-600 mb-2">{personality.name}</h2>
          <p className="text-xl text-gray-500">{personality.nickname}</p>
        </div>

        {/* Main Description */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold mb-4 text-gray-800">性格概述</h3>
          <p className="text-lg text-gray-700 leading-relaxed">{personality.description}</p>
        </div>

        {/* Dimensions Chart */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">四个维度分析</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {Object.keys(dimensions).map((key) => {
              const dim = dimensions[key];
              const pairName = getDimensionPairName(key);
              const dimName = getDimensionName(dim.letter);
              return (
                <div key={key} className="bg-gray-50 rounded-xl p-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-semibold text-gray-600">{pairName}</span>
                    <span className="text-2xl font-bold text-blue-600">{dimName}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition-all duration-1000"
                      style={{ width: `${dim.percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-right text-sm text-gray-600">{dim.percentage}%</div>
                </div>
              );
            })}
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dimensionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              {dimensionData.map((entry, index) => {
                const key = Object.keys(entry).find(k => k !== 'name' && k !== 'fullMark');
                return (
                  <Bar key={index} dataKey={key} fill={`hsl(${220 + index * 30}, 70%, 50%)`} />
                );
              })}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Step II Sub-dimensions */}
        {testType === 'step2' && subDimensions && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">子维度分析</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {Object.keys(subDimensions).map((category) => {
                const radarData = prepareRadarData(category);
                if (radarData.length === 0) return null;
                
                return (
                  <div key={category}>
                    <h4 className="text-lg font-semibold mb-4 text-center">{category} 维度</h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <RadarChart data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="name" />
                        <PolarRadiusAxis domain={[0, 100]} />
                        <Radar name="得分" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Traits */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">主要特征</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {personality.traits.map((trait, index) => (
              <div key={index} className="flex items-start">
                <span className="text-blue-600 mr-3 text-xl">✓</span>
                <span className="text-gray-700">{trait}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths and Weaknesses */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-green-600">优势</h3>
            <ul className="space-y-3">
              {personality.strengths.map((strength, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-3">💪</span>
                  <span className="text-gray-700">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-orange-600">需要注意</h3>
            <ul className="space-y-3">
              {personality.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-orange-500 mr-3">⚠️</span>
                  <span className="text-gray-700">{weakness}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Careers */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">适合的职业</h3>
          <div className="flex flex-wrap gap-3">
            {personality.careers.map((career, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-semibold"
              >
                {career}
              </span>
            ))}
          </div>
        </div>

        {/* Relationships */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">关系建议</h3>
          <p className="text-lg text-gray-700 leading-relaxed">{personality.relationships}</p>
        </div>

        {/* Famous People */}
        {personality.famousPeople && personality.famousPeople.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">代表人物</h3>
            <div className="flex flex-wrap gap-3">
              {personality.famousPeople.map((person, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-semibold"
                >
                  {person}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-4 justify-center my-8 print:hidden">
          <button
            onClick={handleShare}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
          >
            分享结果
          </button>
          <button
            onClick={handleDownload}
            className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium text-sm hover:bg-green-700 transition-colors"
          >
            下载或打印报告
          </button>
          <Link
            to="/history"
            className="px-8 py-3 bg-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:bg-purple-700"
          >
            📝 查看历史
          </Link>
          <Link
            to="/"
            className="px-8 py-3 bg-gray-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:bg-gray-700"
          >
            🏠 返回首页
          </Link>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm">
          <p>测试时间：{new Date(result.timestamp).toLocaleString('zh-CN')}</p>
          <p className="mt-2">MBTI® 是一种用于理解人格差异的工具，仅供参考</p>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;
