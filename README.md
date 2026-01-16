# gitActive by SLA - Commit Graph by Developer

A visualization plugin for Azure DevOps developed by SLA Professionals, LLC that displays commit history as interactive graphs, filterable by developer.

## Features

- **Line Graph Visualization**: View commit trends over time using interactive charts
- **Developer Filtering**: Filter commits by individual developers or view all developers
- **Real-time Data**: Fetches data from your Azure DevOps repositories
- **Responsive Design**: Works on desktop and modern browsers

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the extension:
   ```bash
   npm run build
   ```

3. Package the extension:
   ```bash
   npm run package
   ```

4. Upload to Azure DevOps Marketplace:
   ```bash
   tfx extension publish --manifest-globs vss-extension.json
   ```

## Development

To develop with watch mode:

```bash
npm run dev
```

## Architecture

- **Frontend**: React with Recharts for visualization
- **Data Source**: Azure DevOps REST API (Git client)
- **Build Tool**: Webpack for bundling TypeScript/React

## Permissions

This extension requires:
- `vso.code`: Read access to repositories
- `vso.identity`: Read access to user identities

## Usage

1. Navigate to your project in Azure DevOps
2. Go to the "Code" hub
3. Select "Commit Graphs" tab
4. Use the dropdown to filter by developer or view all

## Configuration

The extension pulls commits from the default branch (main/master) for the last 90 days and groups them by developer and date.

## Future Enhancements

- Branch selection
- Custom date ranges
- Export functionality
- Performance metrics per developer
- Commit message analysis

## About SLA Professionals, LLC

gitActive by SLA is developed and maintained by **SLA Professionals, LLC**, a team dedicated to providing powerful tools for Azure DevOps teams to track, analyze, and optimize their development workflows.

## Support

For issues, feature requests, or questions about gitActive by SLA, please contact SLA Professionals, LLC.
