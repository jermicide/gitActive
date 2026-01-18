# gitActive Deployment Guide

## Package Information

**Package Name**: `SLAProfessionals.gitactive-by-sla-2.0.0.vsix`  
**Size**: 372 KB  
**Version**: 2.0.0  
**Publisher**: SLAProfessionals

## Pre-Deployment Checklist

### ✅ Build Verification
- [x] All three widgets compiled successfully
  - CommitVelocity: 506 KiB (518,024 bytes)
  - TeamActivity: 477 KiB (488,446 bytes)
  - PullRequestStats: 465 KiB (475,756 bytes)
- [x] TypeScript compilation passed with 0 errors
- [x] Webpack build completed with only performance warnings (expected for widget bundles)

### ✅ Package Contents
- [x] Widget HTML files (3)
- [x] Widget JavaScript bundles (3)
- [x] Widget TypeScript definitions (3)
- [x] Placeholder images (7 PNG files)
- [x] README.md
- [x] Extension manifest files

### ⚠️ Known Limitations
- **Placeholder Images**: Currently using minimal 1x1 pixel placeholders
  - Replace before marketplace publication for professional appearance
  - Required sizes documented in `img/README.md`
- **Bundle Size Warnings**: Widget bundles exceed 244 KiB webpack recommendation
  - Acceptable for dashboard widgets with data visualization
  - Future optimization: Consider code splitting or lazy loading

## Deployment to Azure DevOps

### Option 1: Upload to Marketplace (Public)

1. **Navigate to Visual Studio Marketplace**:
   ```
   https://marketplace.visualstudio.com/manage/publishers/SLAProfessionals
   ```

2. **Upload Extension**:
   - Click "New Extension" → "Azure DevOps"
   - Upload `SLAProfessionals.gitactive-by-sla-2.0.0.vsix`
   - Review automatically generated details
   - Click "Upload"

3. **Review and Publish**:
   - Verify widget catalog tiles and previews
   - Update images if needed (recommended before public release)
   - Click "Publish" to make publicly available

### Option 2: Private Deployment (Organization)

1. **Navigate to Organization Extensions**:
   ```
   https://dev.azure.com/{your-org}/_settings/extensions
   ```

2. **Upload Private Extension**:
   - Click "Upload extension"
   - Select `SLAProfessionals.gitactive-by-sla-2.0.0.vsix`
   - Extension will be available immediately to your organization

3. **Install to Projects**:
   - Navigate to Organization Settings → Extensions → Installed
   - Find "gitActive by SLA"
   - Click "Install" and select target projects

### Option 3: Manual Installation (Development/Testing)

For local testing or development environments:

```bash
# Azure DevOps does not support manual .vsix sideloading
# Use Option 2 (Private Deployment) for testing
```

## Widget Configuration

After installation, widgets can be added to dashboards:

1. **Navigate to Dashboard**:
   - Go to Overview → Dashboards
   - Click "Edit" on existing dashboard or "New Dashboard"

2. **Add Widgets**:
   - Click "+" to add widget
   - Search for "gitActive"
   - Choose from:
     - **gitActive: Commit Velocity** - Line chart with date ranges
     - **gitActive: Team Activity** - Bar chart of top contributors
     - **gitActive: Pull Request Stats** - Pie chart of PR distribution

3. **Configure Widget**:
   - Select project and repository in widget settings
   - Save dashboard

## Troubleshooting

### Widget Shows "Loading..." Indefinitely

**Cause**: Missing project or repository context  
**Solution**: 
- Verify widget is added to a project dashboard (not personal)
- Ensure repository ID is correctly configured
- Check browser console for error messages

### "Unable to determine project or repository" Error

**Cause**: Widget configuration not properly initialized  
**Solution**:
- Remove and re-add the widget
- Verify the dashboard is associated with a project
- Confirm repository access permissions

### API Rate Limiting

**Cause**: Fetching large commit history (1000+ commits)  
**Solution**:
- Reduce date range in Commit Velocity widget
- Limit to specific developers using filter
- Widget caches data, so refresh rate is limited

### Bundle Size Warnings During Build

**Status**: Expected behavior  
**Explanation**: Recharts library is included in each widget bundle
**Impact**: None - widgets load asynchronously
**Future Optimization**: Consider extracting Recharts to external CDN

## Build Environment Requirements

### Development
- Node.js 20+
- npm 9+
- TypeScript 5.3.3
- Webpack 5.90.0

### Production Build
```bash
npm install
npm run build        # Compile widgets
npx tfx-cli extension create --manifest-globs vss-extension.json
```

### Clean Build
```bash
npm run clean        # Remove dist/
npm run build        # Rebuild from scratch
npm run package      # Full rebuild + package
```

## Version History

- **2.0.0** (2025-01-17): Complete rearchitecture with widget-based design
- **1.0.2**: Bug fixes for loading state
- **1.0.1**: Initial hub component fixes
- **1.0.0**: Original single hub component

## Support & Documentation

- **README.md**: User-facing installation and feature guide
- **CHANGELOG.md**: Detailed version history
- **.github/copilot-instructions.md**: AI coding agent context
- **img/README.md**: Image asset requirements

## Next Steps

### Before Public Marketplace Release
1. Create professional image assets (128x128 logo, catalog tiles, previews)
2. Add screenshots to README showing widgets in action
3. Consider bundle size optimization
4. Add telemetry/analytics (optional)
5. Create demo video (recommended for marketplace visibility)

### Future Enhancements
- Multi-repository views
- Configurable time windows
- Export data to CSV/Excel
- Custom metrics and KPIs
- Branch comparison views
- Code review insights
