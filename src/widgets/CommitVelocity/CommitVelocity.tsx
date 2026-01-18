import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import * as SDK from 'azure-devops-extension-sdk';
import { GitRestClient } from 'azure-devops-extension-api/Git';
import { getClient } from 'azure-devops-extension-api';
import { format, subDays, startOfDay } from 'date-fns';
import './CommitVelocity.css';

interface CommitData {
  date: string;
  count: number;
}

interface DeveloperCommitData {
  [developer: string]: number;
}

const CommitVelocityWidget: React.FC = () => {
  const [data, setData] = useState<Array<CommitData & DeveloperCommitData>>([]);
  const [developers, setDevelopers] = useState<string[]>([]);
  const [selectedDeveloper, setSelectedDeveloper] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState(30);

  useEffect(() => {
    SDK.init().then(() => {
      fetchCommitData();
    });
  }, [dateRange]);

  const fetchCommitData = async () => {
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

      const fromDate = startOfDay(subDays(new Date(), dateRange));
      
      const commits = await gitClient.getCommits(
        repositoryId,
        {
          fromDate: fromDate.toISOString(),
          $top: 1000
        } as any,
        projectId
      );

      // Aggregate by date and developer
      const dateMap: { [date: string]: any } = {};
      const devSet = new Set<string>();

      commits.forEach((commit: any) => {
        const author = commit.author?.name || 'Unknown';
        const date = format(new Date(commit.author?.date || new Date()), 'yyyy-MM-dd');
        
        devSet.add(author);
        
        if (!dateMap[date]) {
          dateMap[date] = { date, count: 0 };
        }
        
        dateMap[date][author] = (dateMap[date][author] || 0) + 1;
        dateMap[date].count += 1;
      });

      const sortedData = Object.values(dateMap).sort((a, b) => 
        a.date.localeCompare(b.date)
      );

      setData(sortedData);
      setDevelopers(Array.from(devSet).sort());
      setLoading(false);
    } catch (err) {
      console.error('Error fetching commit data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch commits');
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="widget-loading">Loading commit velocity data...</div>;
  }

  if (error) {
    return <div className="widget-error">Error: {error}</div>;
  }

  const colors = ['#0078d4', '#00bcf2', '#00b294', '#bad80a', '#fcd116', '#ff8c00', '#e81123'];

  return (
    <div className="commit-velocity-widget">
      <div className="widget-header">
        <h3>Commit Velocity</h3>
        <div className="widget-controls">
          <select value={dateRange} onChange={(e) => setDateRange(Number(e.target.value))}>
            <option value={7}>Last 7 days</option>
            <option value={14}>Last 14 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
          </select>
          <select value={selectedDeveloper} onChange={(e) => setSelectedDeveloper(e.target.value)}>
            <option value="all">All Developers</option>
            {developers.map(dev => (
              <option key={dev} value={dev}>{dev}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="widget-content">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#edebe9" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 11 }}
              stroke="#605e5c"
            />
            <YAxis 
              tick={{ fontSize: 11 }}
              stroke="#605e5c"
            />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            
            {selectedDeveloper === 'all' ? (
              <Line 
                type="monotone" 
                dataKey="count"
                stroke={colors[0]}
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Total Commits"
              />
            ) : (
              <Line 
                type="monotone" 
                dataKey={selectedDeveloper}
                stroke={colors[0]}
                strokeWidth={2}
                dot={{ r: 3 }}
                name={selectedDeveloper}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CommitVelocityWidget;
