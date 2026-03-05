'use client';

import { ProjectDashboard } from '@/components/ProjectDashboard';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-2">
                📊 项目进度追踪
              </h1>
              <p className="text-gray-400">MotherFaker Studio 实时项目面板</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">最后更新</div>
              <div className="text-lg font-mono text-green-400">
                {new Date().toLocaleTimeString('zh-CN')}
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard */}
        <ProjectDashboard />

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Made with ❤️ by MotherFaker Studio</p>
          <p className="mt-1">数据源：GitHub + OpenClaw Sessions</p>
        </footer>
      </div>
    </main>
  );
}
