# gitActive by SLA - Developer Productivity Insights

**gitActive** is a comprehensive Azure DevOps extension that provides powerful analytics and insights into developer productivity, team performance, and code repository health. Track commits, pull requests, and team activity with beautiful, interactive dashboard widgets.

## 🎯 Features

### Dashboard Widgets

#### gitActive: Commit Velocity
- **Track commit trends over time** with customizable date ranges (7, 14, 30, or 90 days)
- **Filter by individual developer** or view team-wide activity
- **Interactive line charts** showing commit patterns and velocity
- **Perfect for** identifying productivity trends and planning sprints

#### gitActive: Team Activity
- **Top contributor rankings** based on commits, additions, or deletions
- **Visual bar charts** showing relative team member contributions
- **Team metrics** including total contributors and commit counts
- **Perfect for** recognizing top performers and balancing workload

#### gitActive: Pull Request Statistics
- **PR status distribution** with interactive pie charts
- **Average time to merge** calculations
- **Quick stats** for active, completed, and abandoned pull requests
- **Perfect for** monitoring code review efficiency and bottlenecks

## 📦 Installation

### From Azure DevOps Marketplace
1. Visit the [Azure DevOps Marketplace](https://marketplace.visualstudio.com/)
2. Search for "gitActive by SLA"
3. Click **Get it free** and select your Azure DevOps organization
4. Add widgets to your dashboard from the widget catalog

### Manual Installation
```bash
# Clone the repository
git clone https://github.com/yourrepo/gitActive.git
cd gitActive

# Install dependencies
npm install

# Build the extension
npm run build

# Package for marketplace
npm run package

# The .vsix file will be created in the root directory
```

## 🚀 Development

### Prerequisites
- Node.js 20+ and npm
- Azure DevOps organization for testing

### Setup
```bash
npm install          # Install dependencies
npm run dev          # Start watch mode for development
npm run build        # Build for production
npm run clean        # Clean dist directory
npm run package      # Create .vsix package
```

### Project Structure
```
gitActive/
├── src/
│   └── widgets/
│       ├── CommitVelocity/    # Commit trend widget
│       ├── TeamActivity/       # Team contributor widget
│       └── PullRequestStats/   # PR statistics widget
├── dist/                       # Built output
├── img/                        # Widget icons and previews
└── vss-extension.json          # Extension manifest
```

## 🎨 Widget Configuration

All widgets are designed to work seamlessly with Azure DevOps dashboards:

- **Flexible sizing**: Multiple size options to fit your dashboard layout
- **Auto-refresh**: Widgets automatically update with latest data
- **Project-scoped**: Data filtered to the current project and repository
- **Responsive design**: Optimized for all screen sizes

## 🔧 Technical Details

### Built With
- **React 18** - UI framework
- **TypeScript 5** - Type-safe development
- **Recharts 2** - Data visualization
- **Azure DevOps SDK 4** - Extension API integration
- **Webpack 5** - Module bundling

### Permissions Required
- `vso.code` - Read repository commits
- `vso.code_status` - Read pull request status
- `vso.identity` - Read user identity information
- `vso.project` - Read project information

## 📊 Use Cases

- **Sprint Planning**: Analyze commit velocity to estimate team capacity
- **Performance Reviews**: Track individual contributor metrics
- **Process Improvement**: Identify PR review bottlenecks
- **Team Health**: Monitor work distribution and collaboration patterns
- **Retrospectives**: Visualize team activity over sprint cycles

## 🤝 About SLA Professionals, LLC

gitActive is developed and maintained by **SLA Professionals, LLC**, dedicated to providing powerful tools for Azure DevOps teams to track, analyze, and optimize their development workflows.

## 📄 License

Copyright © 2026 SLA Professionals, LLC. All rights reserved.

## 🐛 Support

For issues, feature requests, or questions:
- Open an issue on [GitHub](https://github.com/yourrepo/gitActive/issues)
- Contact SLA Professionals, LLC

---

**gitActive by SLA** - Empowering teams with actionable insights 🚀
