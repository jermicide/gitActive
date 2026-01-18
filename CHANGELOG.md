# Changelog

All notable changes to the gitActive extension will be documented in this file.

## [2.0.0] - 2025-01-17

### 🎉 Complete Rearchitecture

Complete redesign and reimplementation of the extension from a single hub component to a modern widget-based architecture for the Azure DevOps marketplace.

### ✨ Added

- **Three Dashboard Widgets**: Modular architecture with dedicated widgets
  - **Commit Velocity Widget**: Track commit trends over time with customizable date ranges (7, 14, 30, 90 days)
  - **Team Activity Widget**: View top contributors with sortable metrics (commits, additions, deletions)
  - **Pull Request Stats Widget**: Monitor PR distribution and average merge times

### 🔧 Technical Improvements

- **Updated Dependencies**:
  - Node.js 20+ target
  - React 18.2.0
  - TypeScript 5.3.3
  - Azure DevOps Extension SDK 4.0.2
  - Azure DevOps Extension API 4.231.0
  - Webpack 5.90.0
  - Recharts 2.12.0
  - date-fns 3.3.1

- **Modern Build System**:
  - Multi-entry webpack configuration for independent widget builds
  - HTML Webpack Plugin for automated HTML generation
  - CSS loader support for component styles
  - Production-optimized bundles

- **Widget Architecture**:
  - Self-contained widget modules (Component.tsx + Component.css + Component.html + index.tsx)
  - Azure DevOps SDK 4.x integration with proper widget lifecycle
  - Dashboard widget API with configurable sizes
  - Graceful error handling and loading states

### 🎨 Branding

- Rebranded from "Commit Graph" to "gitActive by SLA"
- Updated extension ID: `gitactive-by-sla`
- Professional marketplace presence with widget catalog integration
- Updated all documentation and user-facing text

### 📦 Build Artifacts

- Optimized widget bundles:
  - CommitVelocity: 506 KiB
  - TeamActivity: 477 KiB
  - PullRequestStats: 465 KiB
- Extension package: `SLAProfessionals.gitactive-by-sla-2.0.0.vsix`

### 🗑️ Removed

- Old single hub component architecture (CommitGraphHub.tsx, CommitGraphHub.html)
- Legacy Azure DevOps SDK 1.0/3.0 dependencies

### 🐛 Fixed

- SDK 4.x compatibility issues (removed deprecated CommonServiceIds)
- TypeScript strict mode compliance
- API method signature updates for Git REST client

---

## [1.0.2] - Previous version
Initial hub-based implementation (deprecated)

## [1.0.1] - Previous version
Bug fixes for loading state

## [1.0.0] - Initial Release
First version with single hub component
