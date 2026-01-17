import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

let getClient: any;
let GitRestClient: any;

try {
  const api = require('azure-devops-extension-api');
  getClient = api.getClient;
  
  try {
    const gitApi = require('azure-devops-extension-api/Git');
    GitRestClient = gitApi.GitRestClient;
  } catch (gitErr) {
    console.warn('GitRestClient not available');
  }
} catch (e) {
  console.warn('Azure DevOps SDK not available, using mock if available');
  getClient = (window as any).mockGetClient;
}

interface CommitData {
  date: string;
  [developer: string]: number | string;
}

interface DeveloperCommits {
  [developer: string]: CommitData[];
}

const CommitGraphHub: React.FC = () => {
  const [commits, setCommits] = useState<CommitData[]>([]);
  const [developers, setDevelopers] = useState<string[]>([]);
  const [selectedDeveloper, setSelectedDeveloper] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCommitData();
  }, []);

  const fetchCommitData = async () => {
    try {
      setLoading(true);
      console.log('fetchCommitData started');
      
      if (!getClient) {
        setError('Git client not available. Ensure you are running in Azure DevOps or have mocked the client.');
        setLoading(false);
        return;
      }

      const gitClient = getClient(GitRestClient);
      console.log('gitClient obtained:', gitClient);
      
      // Get the project context
      const projectId = (window as any).__INITIAL_PROPS__?.projectId;
      const repositoryId = (window as any).__INITIAL_PROPS__?.repositoryId;
      
      console.log('Context:', { projectId, repositoryId });

      if (!projectId || !repositoryId) {
        setError('Unable to determine project or repository');
        setLoading(false);
        return;
      }

      // Fetch commits from the last 90 days
      const criteria: any = {
        itemVersion: {
          versionType: 0,
          version: 'main'
        },
        top: 10000,
        skip: 0
      };

      const commitList = await gitClient.getCommits(repositoryId, criteria, projectId);
      
      // Group commits by developer and date
      const commitsByDeveloper: DeveloperCommits = {};
      const developerNames: string[] = [];

      commitList.forEach((commit: any) => {
        const author = commit.author?.name || 'Unknown';
        const date = new Date(commit.author?.date || new Date()).toISOString().split('T')[0];

        if (!developerNames.includes(author)) {
          developerNames.push(author);
        }

        if (!commitsByDeveloper[author]) {
          commitsByDeveloper[author] = [];
        }

        commitsByDeveloper[author].push({
          date,
          commits: 1
        });
      });

      // Aggregate commits by date
      const aggregatedData: { [key: string]: CommitData } = {};

      Object.entries(commitsByDeveloper).forEach(([developer, commitData]) => {
        commitData.forEach(({ date, commits: count }) => {
          if (!aggregatedData[date]) {
            aggregatedData[date] = { date };
          }
          const existing = (aggregatedData[date][developer] as number) || 0;
          aggregatedData[date][developer] = existing + (count as number);
        });
      });

      const sortedData = Object.values(aggregatedData).sort((a, b) => 
        new Date(a.date).getTime() - new Date(b.date).getTime()
      );

      setCommits(sortedData);
      setDevelopers(developerNames.sort());
      setSelectedDeveloper(developerNames[0] || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch commits');
      console.error('Error fetching commits:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading commit data...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  const colors = [
    '#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1',
    '#d084d0', '#82d982', '#f8c471', '#c7acf8'
  ];

  return (
    <div className="commit-graph-hub">
      <h2>Commit History by Developer</h2>
      
      <div className="controls">
        <label htmlFor="developer-select">Filter by Developer: </label>
        <select
          id="developer-select"
          value={selectedDeveloper || ''}
          onChange={(e) => setSelectedDeveloper(e.target.value || null)}
        >
          <option value="">All Developers</option>
          {developers.map(dev => (
            <option key={dev} value={dev}>{dev}</option>
          ))}
        </select>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={commits}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis label={{ value: 'Commits', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          
          {selectedDeveloper ? (
            <Line 
              type="monotone" 
              dataKey={selectedDeveloper}
              stroke={colors[0]}
              connectNulls
              isAnimationActive={false}
            />
          ) : (
            developers.map((dev, idx) => (
              <Line
                key={dev}
                type="monotone"
                dataKey={dev}
                stroke={colors[idx % colors.length]}
                connectNulls
                isAnimationActive={false}
              />
            ))
          )}
        </LineChart>
      </ResponsiveContainer>

      <style>{`
        .commit-graph-hub {
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }
        .controls {
          margin: 20px 0;
          display: flex;
          gap: 10px;
          align-items: center;
        }
        select {
          padding: 8px 12px;
          border-radius: 4px;
          border: 1px solid #ccc;
          font-size: 14px;
        }
        .loading, .error {
          padding: 20px;
          text-align: center;
          font-size: 16px;
        }
        .error {
          color: #c41e3a;
        }
      `}</style>
    </div>
  );
};

export default CommitGraphHub;
