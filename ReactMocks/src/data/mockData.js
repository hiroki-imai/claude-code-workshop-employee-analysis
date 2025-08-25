// Mock data for the employee trait analysis system

export const employees = [
  {
    id: 1,
    name: '田中 花子',
    department: '営業部',
    position: '主任',
    joinYear: 2020,
    age: 28,
    lastLogin: '2025-07-09 14:30',
    strengthsFinderTop: ['責任感', '達成欲', '戦略性'],
    strengthsFinderAll: {
      '責任感': 1,
      '達成欲': 2,
      '戦略性': 3,
      'コミュニケーション': 4,
      '学習欲': 5,
      '分析思考': 15,
      '調和性': 20,
      '包含': 25,
      '共感性': 30,
      '指令性': 12,
      '競争性': 8,
      '慎重さ': 18
    },
    ffsScores: {
      concentration: 6,
      acceptance: 4,
      discrimination: 5,
      diffusion: 3,
      preservation: 6
    },
    avatar: 'bg-blue-100 text-blue-600'
  },
  {
    id: 2,
    name: '佐藤 次郎',
    department: '開発部',
    position: 'シニアエンジニア',
    joinYear: 2018,
    age: 32,
    lastLogin: '2025-07-09 16:45',
    strengthsFinderTop: ['分析思考', '学習欲', '内省'],
    strengthsFinderAll: {
      '分析思考': 1,
      '学習欲': 2,
      '内省': 3,
      '責任感': 8,
      '達成欲': 12,
      '戦略性': 6,
      'コミュニケーション': 20,
      '調和性': 25,
      '包含': 30,
      '共感性': 28,
      '指令性': 15,
      '競争性': 18,
      '慎重さ': 4
    },
    ffsScores: {
      concentration: 3,
      acceptance: 5,
      discrimination: 6,
      diffusion: 4,
      preservation: 3
    },
    avatar: 'bg-green-100 text-green-600'
  },
  {
    id: 3,
    name: '山田 美咲',
    department: '人事部',
    position: '課長',
    joinYear: 2015,
    age: 35,
    lastLogin: '2025-07-09 13:20',
    strengthsFinderTop: ['調和性', '包含', '共感性'],
    strengthsFinderAll: {
      '調和性': 1,
      '包含': 2,
      '共感性': 3,
      'コミュニケーション': 4,
      '責任感': 7,
      '達成欲': 15,
      '戦略性': 20,
      '学習欲': 18,
      '分析思考': 25,
      '内省': 22,
      '指令性': 28,
      '競争性': 30,
      '慎重さ': 12
    },
    ffsScores: {
      concentration: 2,
      acceptance: 6,
      discrimination: 4,
      diffusion: 5,
      preservation: 4
    },
    avatar: 'bg-purple-100 text-purple-600'
  },
  {
    id: 4,
    name: '鈴木 一郎',
    department: '開発部',
    position: 'チームリーダー',
    joinYear: 2019,
    age: 30,
    lastLogin: '2025-07-09 15:10',
    strengthsFinderTop: ['戦略性', '指令性', '責任感'],
    strengthsFinderAll: {
      '戦略性': 1,
      '指令性': 2,
      '責任感': 3,
      '達成欲': 5,
      '競争性': 4,
      'コミュニケーション': 8,
      '学習欲': 12,
      '分析思考': 10,
      '内省': 18,
      '調和性': 25,
      '包含': 28,
      '共感性': 30,
      '慎重さ': 15
    },
    ffsScores: {
      concentration: 5,
      acceptance: 3,
      discrimination: 6,
      diffusion: 4,
      preservation: 4
    },
    avatar: 'bg-red-100 text-red-600'
  },
  {
    id: 5,
    name: '高橋 美里',
    department: '営業部',
    position: '営業担当',
    joinYear: 2022,
    age: 26,
    lastLogin: '2025-07-09 12:45',
    strengthsFinderTop: ['親密性', 'ポジティブ', '社交性'],
    strengthsFinderAll: {
      '親密性': 1,
      'ポジティブ': 2,
      '社交性': 3,
      'コミュニケーション': 4,
      '包含': 6,
      '共感性': 8,
      '調和性': 10,
      '責任感': 5,
      '達成欲': 12,
      '戦略性': 18,
      '学習欲': 15,
      '分析思考': 22,
      '内省': 25,
      '指令性': 28,
      '競争性': 20,
      '慎重さ': 30
    },
    ffsScores: {
      concentration: 3,
      acceptance: 6,
      discrimination: 4,
      diffusion: 5,
      preservation: 3
    },
    avatar: 'bg-pink-100 text-pink-600'
  }
];

export const departments = [
  { value: '', label: '全ての部署' },
  { value: '営業部', label: '営業部' },
  { value: 'マーケティング部', label: 'マーケティング部' },
  { value: '開発部', label: '開発部' },
  { value: '人事部', label: '人事部' },
  { value: '経理部', label: '経理部' }
];

export const strengthsFinderTraits = [
  '責任感', '戦略性', '達成欲', 'コミュニケーション', '学習欲', '分析思考',
  '調和性', '包含', '共感性', '指令性', '競争性', '慎重さ', '親密性', 
  'ポジティブ', '社交性', '内省'
];

export const ffsFactors = [
  { key: 'concentration', label: '凝縮性', color: 'bg-red-400' },
  { key: 'acceptance', label: '受容性', color: 'bg-blue-400' },
  { key: 'discrimination', label: '弁別性', color: 'bg-green-400' },
  { key: 'diffusion', label: '拡散性', color: 'bg-yellow-400' },
  { key: 'preservation', label: '保全性', color: 'bg-purple-400' }
];

export const savedSearches = [
  { id: 1, name: '営業部リーダー候補', conditions: { department: '営業部', traits: ['責任感', '指令性'] }, count: 12 },
  { id: 2, name: '責任感が強い開発者', conditions: { department: '開発部', traits: ['責任感'] }, count: 8 },
  { id: 3, name: '新人研修適性者', conditions: { traits: ['包含', '共感性', '調和性'] }, count: 23 }
];