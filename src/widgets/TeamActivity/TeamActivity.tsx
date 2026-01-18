import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import * as SDK from 'azure-devops-extension-sdk';
import { GitRestClient } from 'azure-devops-extension-api/Git';
import { getClient } from 'azure-devops-extension-api';
import { subDays } from 'date-fns';
import './TeamActivity.css';

interface DeveloperActivity {
  developer: string;
  commits: number;
  additions: number;
  deletions: number;
}

const TeamActivityWidget: React.FC = () => {
  const [data, setData] = useState<DeveloperActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'commits' | 'additions' | 'deletions'>('commits');

  useEffect(() => {
    SDK.init().then(() => {
      fetchTeamActivity();
    });
  }, []);

  const fetchTeamActivity = async () => {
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

      const fromDate = subDays(new Date(), 30);
      
      const commits = await gitClient.getCommits(
        repositoryId,
        {
          fromDate: fromDate.toISOString(),
          $top: 500
        } as any,
        projectId
      );

      // Aggregate by developer
      const developerMap: { [key: string]: DeveloperActivity } = {};

      commits.forEach((commit: any) => {
        const author = commit.author?.name || 'Unknown';
        
        if (!developerMap[author]) {
          developerMap[author] = {
            developer: author,
            commits: 0,
            additions: 0,
            deletions: 0
          };
        }
        
        developerMap[author].commits += 1;
        developerMap[author].additions += commit.changeCounts?.Add || 0;
        developerMap[author].deletions += commit.changeCounts?.Delete || 0;
      });

      const sortedData = Object.values(developerMap)
        .sort((a, b) => b[sortBy] - a[sortBy])
        .slice(0, 10);

      setData(sortedData);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching team activity:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch team activity');
      setLoading(false);
    }
  };

  const handleSortChange = (newSort: 'commits' | 'additions' | 'deletions') => {
    setSortBy(newSort);
    const sorted = [...data].sort((a, b) => b[newSort] - a[newSort]);
    setData(sorted);
  };

  if (loading) {
    return <div className="widget-loading">Loading team activity...</div>;
  }

  if (error) {
    return <div className="widget-error">Error: {error}</div>;
  }

  const colors = ['#0078d4', '#00bcf2', '#00b294'];

  return (
    <div className="team-activity-widget">
      <div className="widget-header">
        <h3>Team Activity (Last 30 Days)</h3>
        <div className="widget-controls">
          <button 
            className={sortBy === 'commits' ? 'active' : ''}
            onClick={() => handleSortChange('commits')}
          >
            Commits
          </button>
          <button 
            className={sortBy === 'additions' ? 'active' : ''}
            onClick={() => handleSortChange('additions')}
          >
            Additions
          </button>
          <button 
            className={sortBy === 'deletions' ? 'active' : ''}
            onClick={() => handleSortChange('deletions')}
          >
            Deletions
          </button>
        </div>
      </div>
      
      <div className="widget-content">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#edebe9" />
            <XAxis type="number" tick={{ fontSize: 11 }} stroke="#605e5c" />
            <YAxis 
              dataKey="developer" 
              type="category" 
              width={100}
              tick={{ fontSize: 11 }}
              stroke="#605e5c"
            />
            <Tooltip />
            <Bar dataKey={sortBy} radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        
        <div className="activity-summary">
          <div className="summary-item">
            <span className="label">Total Contributors:</span>
            <span className="value">{data.length}</span>
          </div>
          <div className="summary-item">
            <span className="label">Total Commits:</span>
            <span className="value">{data.reduce((sum, d) => sum + d.commits, 0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamActivityWidget;
