'use client';

import { useState, useEffect } from 'react';

// 项目状态类型
type ProjectStatus = 'active' | 'completed' | 'blocked';

interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  lastCommit?: string;
  lastCommitTime?: string;
  repo: string;
  assignee?: string;
}

// MVP: 模拟项目数据（后续连接 GitHub API）
const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: '🎹 键盘钢琴',
    description: '键盘弹奏 + 粒子特效 + 录音回放',
    status: 'completed',
    progress: 100,
    lastCommit: 'feat: add record and playback functionality',
    lastCommitTime: '2026-03-04 23:30',
    repo: 'https://github.com/MotherFakerrAI/keyboard-piano',
    assignee: 'coder',
  },
  {
    id: '2',
    name: '🌃 赛博许愿池',
    description: '赛博朋克风格许愿签生成器',
    status: 'completed',
    progress: 100,
    lastCommit: 'feat: cyber wishing pool - generate cyberpunk style wish cards',
    lastCommitTime: '2026-03-04 23:49',
    repo: 'https://github.com/MotherFakerrAI/cyber-wishing-pool',
    assignee: 'coder',
  },
  {
    id: '3',
    name: '🌍 智能旅行规划助手',
    description: 'CopilotKit 实验 - AI 旅行规划',
    status: 'active',
    progress: 45,
    lastCommit: 'feat: initial travel planner with CopilotKit integration',
    lastCommitTime: '2026-03-05 23:52',
    repo: 'https://github.com/MotherFakerrAI/travel-planner',
    assignee: 'coder',
  },
  {
    id: '4',
    name: '👨‍💻 代码审查助手',
    description: 'CopilotKit 实验 - AI 代码审查',
    status: 'active',
    progress: 60,
    lastCommit: 'feat: code reviewer with CopilotKit + Groq integration',
    lastCommitTime: '2026-03-06 00:31',
    repo: 'https://github.com/MotherFakerrAI/code-reviewer',
    assignee: 'coder',
  },
  {
    id: '5',
    name: '📊 进度追踪工具',
    description: '实时项目进度面板 + Feishu 推送',
    status: 'active',
    progress: 30,
    lastCommit: 'feat: initial progress tracker MVP',
    lastCommitTime: '刚刚',
    repo: 'https://github.com/MotherFakerrAI/progress-tracker',
    assignee: 'coder',
  },
  {
    id: '6',
    name: '🤖 群聊 reaction 机',
    description: '关键词自动回复机器人',
    status: 'blocked',
    progress: 20,
    lastCommit: '待确认技术方案',
    lastCommitTime: '等待中',
    repo: '待创建',
    assignee: 'coder',
  },
];

export function ProjectDashboard() {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [filter, setFilter] = useState<'all' | ProjectStatus>('all');
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // 模拟自动刷新（后续连接真实 API）
  useEffect(() => {
    const timer = setInterval(() => {
      setLastUpdated(new Date());
      // TODO: 调用 GitHub API 获取最新提交
    }, 60000); // 每分钟刷新

    return () => clearInterval(timer);
  }, []);

  // 过滤项目
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.status === filter);

  // 统计
  const stats = {
    total: projects.length,
    active: projects.filter(p => p.status === 'active').length,
    completed: projects.filter(p => p.status === 'completed').length,
    blocked: projects.filter(p => p.status === 'blocked').length,
  };

  return (
    <div className="space-y-6">
      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="总项目" value={stats.total} color="gray" />
        <StatCard label="进行中" value={stats.active} color="blue" />
        <StatCard label="已完成" value={stats.completed} color="green" />
        <StatCard label="卡住" value={stats.blocked} color="red" />
      </div>

      {/* 过滤器 */}
      <div className="flex gap-2">
        <FilterButton 
          active={filter === 'all'} 
          onClick={() => setFilter('all')}
        >
          全部 ({stats.total})
        </FilterButton>
        <FilterButton 
          active={filter === 'active'} 
          onClick={() => setFilter('active')}
        >
          进行中 ({stats.active})
        </FilterButton>
        <FilterButton 
          active={filter === 'completed'} 
          onClick={() => setFilter('completed')}
        >
          已完成 ({stats.completed})
        </FilterButton>
        <FilterButton 
          active={filter === 'blocked'} 
          onClick={() => setFilter('blocked')}
        >
          卡住 ({stats.blocked})
        </FilterButton>
      </div>

      {/* 项目列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* 刷新提示 */}
      <div className="text-center text-gray-500 text-sm">
        自动刷新中 • 下次更新：{new Date(Date.now() + 60000).toLocaleTimeString('zh-CN')}
      </div>
    </div>
  );
}

// 统计卡片组件
function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  const colorClasses = {
    gray: 'from-gray-700 to-gray-600',
    blue: 'from-blue-600 to-blue-500',
    green: 'from-green-600 to-green-500',
    red: 'from-red-600 to-red-500',
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses]} rounded-xl p-4 shadow-lg`}>
      <div className="text-3xl font-bold text-white">{value}</div>
      <div className="text-sm text-gray-200">{label}</div>
    </div>
  );
}

// 过滤器按钮
function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
        active 
          ? 'bg-blue-600 text-white' 
          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
      }`}
    >
      {children}
    </button>
  );
}

// 项目卡片组件
function ProjectCard({ project }: { project: Project }) {
  const statusConfig = {
    active: { label: '进行中', color: 'bg-blue-500' },
    completed: { label: '已完成', color: 'bg-green-500' },
    blocked: { label: '卡住', color: 'bg-red-500' },
  };

  const status = statusConfig[project.status];

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors">
      {/* 头部 */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-white">{project.name}</h3>
        <span className={`px-2 py-1 rounded text-xs font-medium text-white ${status.color}`}>
          {status.label}
        </span>
      </div>

      {/* 描述 */}
      <p className="text-gray-400 text-sm mb-4">{project.description}</p>

      {/* 进度条 */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-400">进度</span>
          <span className="text-gray-300">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all ${
              project.progress === 100 ? 'bg-green-500' :
              project.status === 'blocked' ? 'bg-red-500' :
              'bg-blue-500'
            }`}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      {/* 最近提交 */}
      {project.lastCommit && (
        <div className="bg-gray-900 rounded-lg p-3 mb-4">
          <div className="text-xs text-gray-500 mb-1">最近提交</div>
          <div className="text-sm text-gray-300 truncate">{project.lastCommit}</div>
          <div className="text-xs text-gray-500 mt-1">{project.lastCommitTime}</div>
        </div>
      )}

      {/* 底部信息 */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">👤 {project.assignee || '未分配'}</span>
        <a 
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300"
        >
          查看仓库 →
        </a>
      </div>
    </div>
  );
}
