import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import * as SDK from 'azure-devops-extension-sdk';
import { GitRestClient, PullRequestStatus } from 'azure-devops-extension-api/Git';
import { getClient } from 'azure-devops-extension-api';
import './PullRequestStats.css';

interface PRStats {
  status: string;
  count: number;
  color: string;
}

const PullRequestStatsWidget: React.FC = () => {
  const [stats, setStats] = useState<PRStats[]>([]);
  const [totalPRs, setTotalPRs] = useState(0);
  const [avgTimeToMerge, setAvgTimeToMerge] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    SDK.init().then(() => {
      fetchPRStats();
    });
  }, []);

  const fetchPRStats = async () => {
    try {
      setLoading(true);
      setError(null);

      const gitClient = getClient(GitRestClient);
      const config = SDK.getConfiguration();
      const projectId = config.witInputs?.projectId;
      const repositoryId = config.witInputs?.repositoryId;

      if (!projectId || !repositoryId) {
        setError('Unable to determine project or repository');
        setLoading(false);
        return;
      }

      // Fetch all PRs (active, completed, abandoned)
      const [activePRs, completedPRs, abandonedPRs] = await Promise.all([
        gitClient.getPullRequests(repositoryId, { status: PullRequestStatus.Active } as any, projectId),
        gitClient.getPullRequests(repositoryId, { status: PullRequestStatus.Completed } as any, projectId, undefined, 0, 100),
        gitClient.getPullRequests(repositoryId, { status: PullRequestStatus.Abandoned } as any, projectId, undefined, 0, 50)
      ]);

      const statsData: PRStats[] = [
        { status: 'Active', count: activePRs.length, color: '#0078d4' },
        { status: 'Completed', count: completedPRs.length, color: '#00b294' },
        { status: 'Abandoned', count: abandonedPRs.length, color: '#8a8886' }
      ];

      // Calculate average time to merge for completed PRs
      let totalTime = 0;
      let mergedCount = 0;

      completedPRs.forEach((pr: any) => {
        if (pr.creationDate && pr.closedDate) {
          const created = new Date(pr.creationDate);
          const closed = new Date(pr.closedDate);
          totalTime += (closed.getTime() - created.getTime()) / (1000 * 60 * 60); // hours
          mergedCount++;
        }
      });

      const avgHours = mergedCount > 0 ? totalTime / mergedCount : 0;

      setStats(statsData);
      setTotalPRs(activePRs.length + completedPRs.length + abandonedPRs.length);
      setAvgTimeToMerge(avgHours);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching PR stats:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch pull request stats');
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="widget-loading">Loading pull request stats...</div>;
  }

  if (error) {
    return <div className="widget-error">Error: {error}</div>;
  }

  const formatTimeToMerge = (hours: number): string => {
    if (hours < 24) {
      return `${hours.toFixed(1)}h`;
    } else {
      const days = hours / 24;
      return `${days.toFixed(1)}d`;
    }
  };

  return (
    <div className="pr-stats-widget">
      <div className="widget-header">
        <h3>Pull Request Statistics</h3>
      </div>
      
      <div className="widget-content">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{totalPRs}</div>
            <div className="stat-label">Total PRs</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.find(s => s.status === 'Active')?.count || 0}</div>
            <div className="stat-label">Active</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{formatTimeToMerge(avgTimeToMerge)}</div>
            <div className="stat-label">Avg. Time to Merge</div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={stats}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ status, count }) => `${status}: ${count}`}
              outerRadius={70}
              fill="#8884d8"
              dataKey="count"
            >
              {stats.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PullRequestStatsWidget;
