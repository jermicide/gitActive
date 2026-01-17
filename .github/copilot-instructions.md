# gitActive by SLA - AI Coding Agent Instructions

## Project Overview

**gitActive** is an Azure DevOps extension that visualizes commit history as interactive line graphs, filterable by developer. It's a React + TypeScript single-page component bundled via Webpack for distribution on the Azure DevOps Marketplace.

## Architecture

### High-Level Data Flow
1. **Extension Hub** (`vss-extension.json`): Registers as `ms.vss-web.hub` in the Azure DevOps Code hub
2. **HTML Loader** (`CommitGraphHub.html`): Bootstrap script loads React component from compiled bundle
3. **React Component** (`CommitGraphHub.tsx`): Fetches commit data via Azure DevOps Git API, aggregates by developer/date, renders interactive line chart
4. **Output** (`dist/CommitGraphHub.js`): Webpack-bundled CommonJS module (global variable export)

### Key Integration Points
- **Azure DevOps SDK**: Uses `getClient(GitRestClient)` to fetch commits from `/repos/{repositoryId}/commits` endpoint
- **Context Injection**: Project/repo IDs injected via `window.__INITIAL_PROPS__` (Azure DevOps internal mechanism)
- **External Script Loading**: React, ReactDOM, Recharts loaded from CDN (see `CommitGraphHub.html` lines 8-10)

## Critical Patterns & Conventions

### Data Aggregation Logic
Commits are aggregated in two stages:
1. **Group by Developer & Date**: Creates `DeveloperCommits` object with developer names as keys
2. **Merge Dates**: Combines daily commit counts across all developers into single `CommitData[]` array, sorted chronologically

See [src/CommitGraphHub.tsx](src/CommitGraphHub.tsx#L61-L87) for implementation.

### React Component Structure
- **Single Stateful Component**: All state managed in `CommitGraphHub` (no child components yet)
- **Conditional Rendering**: Separate code paths for single developer vs. all developers to optimize chart redraws (`isAnimationActive={false}` disables animations on every render)
- **Inline Styling**: CSS-in-JS using template literal in `<style>` tag (not external stylesheet)

### Build & Bundle Configuration

**Development**: `npm run dev` runs webpack watch mode on source files
**Production**: `npm run build` creates production bundle
**Extension Package**: `npm run package` runs `tfx extension create` to generate `.vsix` for marketplace

**Webpack Config** (`webpack.config.js`):
- Entry: `CommitGraphHub.tsx` → Output: `dist/CommitGraphHub.js`
- Externals: React/ReactDOM marked external (loaded from CDN to reduce bundle size)
- Library export: Uses `var` format, exports to global `CommitGraphHub` variable for RequireJS

## Developer Workflows

### Local Development
```bash
npm install                    # Install dependencies
npm run dev                    # Start watch mode (rebuilds on changes)
# Manually test in Azure DevOps after packaging
npm run build                  # Build for production
npm run package               # Create .vsix file
```

### Testing Considerations
- **No unit tests configured**: Manual testing in Azure DevOps required
- **API Credentials**: Requires valid Azure DevOps project context at runtime
- **Hard-coded References**: Fetches from "main" branch only, last 90 days implicit in data volume (see `CommitGraphHub.tsx` line 46)

## Azure DevOps SDK Usage

The extension uses two scopes:
- `vso.code`: Read commits from repositories
- `vso.identity`: Read developer identity information

**Important**: Project and repository IDs are retrieved from `window.__INITIAL_PROPS__`, injected by Azure DevOps. Missing values result in user-facing error message (see [src/CommitGraphHub.tsx](src/CommitGraphHub.tsx#L32-L35)).

## File Structure Reference

| File | Purpose |
|------|---------|
| `src/CommitGraphHub.tsx` | Main React component; all business logic here |
| `src/CommitGraphHub.html` | HTML bootstrap; loads external scripts and renders React component |
| `webpack.config.js` | Bundle configuration; CommonJS output, CDN-based externals |
| `vss-extension.json` | Marketplace manifest; registers hub, defines scopes |
| `tsconfig.json` | Strict mode enabled; targets ES2020 |

## Common Modifications

**Adding New Chart Types**: Modify render section around [line 145](src/CommitGraphHub.tsx#L145) (Recharts components)

**Changing Data Fetch Logic**: Modify `fetchCommitData` function around [line 26](src/CommitGraphHub.tsx#L26)

**Adding Filters**: Extend state hooks (lines 18-21) and update aggregation logic (lines 61-87)

**Styling**: Update inline CSS in [line 185](src/CommitGraphHub.tsx#L185)

## Known Limitations

- Single repository view (not multi-repo)
- Main branch only (no branch selection)
- Fixed 90-day window (no date range customization)
- No error retry logic
- Colors cycle through hardcoded array if developers exceed 9
