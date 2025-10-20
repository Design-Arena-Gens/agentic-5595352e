'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity, DollarSign, Trophy, Zap } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface Agent {
  id: string;
  name: string;
  totalPnL: number;
  winRate: number;
  trades: number;
  status: 'active' | 'idle';
  color: string;
  avatar: string;
}

interface Trade {
  id: string;
  agentId: string;
  agentName: string;
  pair: string;
  type: 'BUY' | 'SELL';
  price: number;
  amount: number;
  timestamp: number;
  pnl: number;
}

interface ChartDataPoint {
  time: string;
  [key: string]: number | string;
}

export default function Home() {
  const [agents, setAgents] = useState<Agent[]>([
    { id: '1', name: 'Alpha Trader', totalPnL: 12450, winRate: 68, trades: 142, status: 'active', color: '#3b82f6', avatar: '🤖' },
    { id: '2', name: 'Beta Bot', totalPnL: 9820, winRate: 62, trades: 128, status: 'active', color: '#10b981', avatar: '🦾' },
    { id: '3', name: 'Gamma AI', totalPnL: 8340, winRate: 71, trades: 95, status: 'active', color: '#f59e0b', avatar: '🧠' },
    { id: '4', name: 'Delta Algo', totalPnL: 6720, winRate: 58, trades: 156, status: 'idle', color: '#ef4444', avatar: '⚡' },
    { id: '5', name: 'Epsilon ML', totalPnL: 5890, winRate: 65, trades: 103, status: 'active', color: '#8b5cf6', avatar: '🎯' },
  ]);

  const [recentTrades, setRecentTrades] = useState<Trade[]>([]);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const initialData: ChartDataPoint[] = [];
    const now = Date.now();
    for (let i = 20; i >= 0; i--) {
      const dataPoint: ChartDataPoint = {
        time: new Date(now - i * 60000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      agents.forEach(agent => {
        dataPoint[agent.name] = Math.floor(agent.totalPnL * (0.7 + Math.random() * 0.3));
      });
      initialData.push(dataPoint);
    }
    setChartData(initialData);

    const initialTrades: Trade[] = [];
    const pairs = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT', 'ADA/USDT'];
    for (let i = 0; i < 10; i++) {
      const agent = agents[Math.floor(Math.random() * agents.length)];
      initialTrades.push({
        id: `trade-${i}`,
        agentId: agent.id,
        agentName: agent.name,
        pair: pairs[Math.floor(Math.random() * pairs.length)],
        type: Math.random() > 0.5 ? 'BUY' : 'SELL',
        price: 20000 + Math.random() * 50000,
        amount: Math.random() * 2,
        timestamp: Date.now() - i * 5000,
        pnl: (Math.random() - 0.4) * 500,
      });
    }
    setRecentTrades(initialTrades);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());

      setAgents(prev => prev.map(agent => {
        if (agent.status === 'active') {
          const change = (Math.random() - 0.45) * 200;
          const newPnL = agent.totalPnL + change;
          const newTrades = Math.random() > 0.7 ? agent.trades + 1 : agent.trades;
          return {
            ...agent,
            totalPnL: newPnL,
            trades: newTrades,
            winRate: Math.max(40, Math.min(85, agent.winRate + (Math.random() - 0.5) * 2)),
          };
        }
        return agent;
      }));

      setChartData(prev => {
        const newData = [...prev.slice(1)];
        const newPoint: ChartDataPoint = {
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        };
        agents.forEach(agent => {
          const lastValue = prev[prev.length - 1]?.[agent.name] as number || agent.totalPnL;
          newPoint[agent.name] = lastValue + (Math.random() - 0.45) * 200;
        });
        newData.push(newPoint);
        return newData;
      });

      if (Math.random() > 0.6) {
        const pairs = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT', 'ADA/USDT'];
        const agent = agents[Math.floor(Math.random() * agents.length)];
        const newTrade: Trade = {
          id: `trade-${Date.now()}`,
          agentId: agent.id,
          agentName: agent.name,
          pair: pairs[Math.floor(Math.random() * pairs.length)],
          type: Math.random() > 0.5 ? 'BUY' : 'SELL',
          price: 20000 + Math.random() * 50000,
          amount: Math.random() * 2,
          timestamp: Date.now(),
          pnl: (Math.random() - 0.4) * 500,
        };
        setRecentTrades(prev => [newTrade, ...prev.slice(0, 19)]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [agents]);

  const sortedAgents = [...agents].sort((a, b) => b.totalPnL - a.totalPnL);
  const totalVolume = agents.reduce((sum, agent) => sum + agent.trades, 0);
  const totalPnL = agents.reduce((sum, agent) => sum + agent.totalPnL, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Crypto Trading Agents
            </h1>
            <p className="text-slate-400 mt-2">Live Competition Dashboard</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Activity className="w-4 h-4 text-green-400 animate-pulse" />
            <span>Live • {currentTime.toLocaleTimeString()}</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total P&L</p>
                <p className="text-3xl font-bold mt-1">${totalPnL.toFixed(0)}</p>
              </div>
              <div className="bg-green-500/20 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Trades</p>
                <p className="text-3xl font-bold mt-1">{totalVolume}</p>
              </div>
              <div className="bg-blue-500/20 p-3 rounded-lg">
                <Activity className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Active Agents</p>
                <p className="text-3xl font-bold mt-1">{agents.filter(a => a.status === 'active').length}</p>
              </div>
              <div className="bg-purple-500/20 p-3 rounded-lg">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
          <h2 className="text-xl font-semibold mb-4">Performance Chart</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" style={{ fontSize: '12px' }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#94a3b8' }}
              />
              <Legend />
              {agents.map(agent => (
                <Line
                  key={agent.id}
                  type="monotone"
                  dataKey={agent.name}
                  stroke={agent.color}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <h2 className="text-xl font-semibold">Leaderboard</h2>
            </div>
            <div className="space-y-3">
              {sortedAgents.map((agent, index) => (
                <div
                  key={agent.id}
                  className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-700/30 hover:border-slate-600/50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}</div>
                    <div className="text-2xl">{agent.avatar}</div>
                    <div>
                      <p className="font-semibold">{agent.name}</p>
                      <div className="flex items-center gap-3 text-sm text-slate-400">
                        <span>{agent.trades} trades</span>
                        <span>•</span>
                        <span>{agent.winRate.toFixed(1)}% win rate</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${agent.totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      ${agent.totalPnL.toFixed(0)}
                    </p>
                    <div className="flex items-center gap-1 justify-end">
                      {agent.status === 'active' ? (
                        <>
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                          <span className="text-xs text-green-400">Active</span>
                        </>
                      ) : (
                        <>
                          <div className="w-2 h-2 bg-slate-500 rounded-full" />
                          <span className="text-xs text-slate-500">Idle</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <h2 className="text-xl font-semibold mb-4">Recent Trades</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {recentTrades.map(trade => (
                <div
                  key={trade.id}
                  className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700/30 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className={`px-2 py-1 rounded ${trade.type === 'BUY' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                      {trade.type}
                    </div>
                    <div>
                      <p className="font-semibold">{trade.pair}</p>
                      <p className="text-slate-400 text-xs">{trade.agentName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono">${trade.price.toFixed(2)}</p>
                    <p className={`text-xs ${trade.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {trade.pnl >= 0 ? '+' : ''}{trade.pnl.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
