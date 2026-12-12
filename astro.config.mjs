import { defineConfig, passthroughImageService } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';
import rehypeAstroRelativeMarkdownLinks from "astro-rehype-relative-markdown-links";
import starlightLinksValidator from 'starlight-links-validator';
import redirects from "./redirects.js";
import llmsTxt from './src/scripts/llms-txt.mjs';

const site = 'https://docs.testomat.io';

const options = {
    collectionBase: false,
};

// Shared by Starlight navigation and the llms.txt build generator.
let docsSidebar;

export default defineConfig({
	site,
	image: {
		service: passthroughImageService()
	},
	prefetch: true,
	integrations: [
		starlight({
			plugins: [
				starlightImageZoom(),
				starlightLinksValidator({
					errorOnRelativeLinks: false,
					errorOnInvalidHashes: false,
				}),
			],
			title: 'Docs',
			pagefind: false,

			logo: {
				light: './src/assets/logo-light.svg',
				dark: './src/assets/logo-dark.svg',
			},
			customCss: [
				'./src/styles/custom.css',
			],

      editLink: {
        baseUrl: 'https://github.com/testomatio/docs/edit/docs/',
      },

			favicon: '/logo.svg',

			head: [
				{
					tag: 'script',
					attrs: {
						type: 'text/javascript'
					},
					content: `window.$crisp=[];window.CRISP_WEBSITE_ID="4192ab4e-8b76-4b7e-a8c4-ea66dea249e7";(function(){d=document;s=d.createElement("script");s.src="https://client.crisp.chat/l.js";s.async=1;d.getElementsByTagName("head")[0].appendChild(s);})();`,
				},
				// {
				// 	tag: 'script',
				// 	attrs: {
				// 		type: 'text/javascript',
				// 		async: true,
				// 		src: 'https://docsai.app/embed.min.js',
				// 		'project-id': 'clfvl6jdx0003mc0u9rpp4b3a',
				// 		'primary-color': "#000"
				// 	}
				// },
				{
					tag: 'script',
					attrs: {
						type: 'text/javascript'
					},
					content: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0], j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src= 'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f); })(window,document,'script','dataLayer','GTM-TJLSW3S');`,
				},
			],

			components: {
				Head: './src/components/Head.astro',
				SocialIcons: './src/components/Links.astro',
				Search: './src/components/Search.astro',
				PageTitle: './src/components/PageTitle.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				MarkdownContent: './src/components/MarkdownContent.astro',
			},

			sidebar: (docsSidebar = [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Start from Scratch', link: '/getting-started'},
						{ label: 'Switch Between Projects', link: '/getting-started/switch-projects'},
						{ label: 'Explore Testomat.io Apps', link: '/getting-started/testomat-apps'},
					],
				},
        			{
					label: 'Tutorials',
						items: [
							{ label: 'Overview', link: '/tutorials'},
              				{ label: 'Manual Testing - Classic', link: '/tutorials/manual-testing-classic'},
							{ label: 'Manual Testing - BDD', link: '/tutorials/manual-testing-bdd'},
							{ label: 'Working With Plans', link: '/tutorials/working-with-plans'},
        	    			{ label: 'Working With Jira', link: '/tutorials/working-with-jira'},
							{ label: 'Using AI in Testing', link: '/tutorials/using-ai-in-testing'},
							{ label: 'MCP - Connect Claude', link: '/tutorials/connect-claude-to-testomat'},
							{ label: 'MCP - Connect ChatGPT', link: '/tutorials/connect-chatgpt-to-testomat'},
							{ label: 'MCP - Connect with a Config File', link: '/tutorials/mcp-connection'},
							{ label: 'Interacting via API', link: '/tutorials/interacting-via-api'},
							{ label: 'Set Up Read-Only Access', link: '/tutorials/set-up-read-only-access'},
							{ label: 'Migration from TestRail', link: '/tutorials/migration-from-testrail'},
							{ label: 'Migration from Qase', link: '/tutorials/migration-from-qase'},
							{ label: 'Playwright', link: '/tutorials/playwright'},
							{ label: 'Java Integration', link: '/tutorials/java'},
							{ label: 'WebdriverIO', link: '/tutorials/webdriver'},
						],
       				},
        			{
					label: 'Project',
					items: [
						{ label: 'Overview', link: '/project' },
						{
							label: 'Tests',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/project/tests' },
								{
									label: 'Concepts',
									collapsed: true,
									items: [
										{ label: 'Classical Test Case Editor', link: '/project/tests/classical-test-case-editor' },
										{ label: 'BDD Test Case Editor', link: '/project/tests/bdd-test-case-editor' },
										{ label: 'Group Scenarios with Gherkin Rules', link: '/project/tests/gherkin-rules' },
										{ label: 'Classical vs BDD', link: '/project/tests/classical-vs-bdd' },
										{ label: 'Converting to BDD', link: '/project/tests/converting-to-bdd' },
									],
								},
								{
									label: 'Create and Edit Tests',
									collapsed: true,
									items: [
										{ label: 'Suites and Folders', link: '/project/tests/suites-and-folders' },
										{ label: 'Create a Test', link: '/project/tests/create-a-test' },
										{ label: 'Test Steps and Expected Results', link: '/project/tests/test-steps-and-expected-results' },
										{ label: 'Edit Test Steps', link: '/project/tests/edit-test-steps' },
										{ label: 'Test Attachments', link: '/project/tests/test-attachments' },
										{ label: 'Tags, Labels, and Assignees', link: '/project/tests/tags-labels-and-assignees' },
										{ label: 'Test Priority', link: '/project/tests/test-priority' },
										{ label: 'Dynamic Parameters', link: '/project/tests/dynamic-parameters' },
									],
								},
								{
									label: 'Organize Tests',
									collapsed: true,
									items: [
										{ label: 'Copying Tests and Suites', link: '/project/tests/copying-tests-and-suites' },
										{ label: 'Move Tests', link: '/project/tests/move-tests' },
										{ label: 'Bulk Test Selection', link: '/project/tests/bulk-test-selection' },
										{ label: 'Test Tree Display', link: '/project/tests/test-tree-display' },
									],
								},
								{
									label: 'Recover Tests',
									collapsed: true,
									items: [
										{ label: 'Restoring Deleted Tests', link: '/project/tests/restoring-deleted-tests' },
										{ label: 'Undetaching Tests', link: '/project/tests/undetaching-tests' },
									],
								},
								{
									label: 'Share Tests',
									collapsed: true,
									items: [
										{ label: 'Sharing Tests and Suites', link: '/project/tests/sharing-tests-and-suites' },
										{ label: 'Test URL and ID', link: '/project/tests/test-url-and-id' },
									],
								},
							],
						},
						{
							label: 'Runs',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/project/runs' },
								{
									label: 'Launch Runs',
									collapsed: true,
									items: [
										{ label: 'Manual, Automated, and Mixed Runs', link: '/project/runs/run-types' },
										{ label: 'Launch a Manual Run', link: '/project/runs/launch-a-manual-run' },
										{ label: 'Launch Tests from the Tests Page', link: '/project/runs/launch-tests-from-the-tests-page' },
										{ label: 'Run Automated Tests Manually', link: '/project/runs/run-automated-tests-manually' },
										{ label: 'Launch a Mixed Run', link: '/project/runs/launch-a-mixed-run' },
										{ label: 'Run Tests in Multiple Environments', link: '/project/runs/run-tests-in-multiple-environments' },
										{ label: 'Report Automated Tests', link: '/project/runs/report-automated-tests' },
										{ label: 'Report Parallel Tests', link: '/project/runs/report-parallel-tests' },
									],
								},
								{
									label: 'Execute a Run',
									collapsed: true,
									items: [
										{ label: 'Set Test Results', link: '/project/runs/set-test-results' },
										{ label: 'Custom Statuses', link: '/project/runs/custom-statuses' },
										{ label: 'Assign Testers in a Run', link: '/project/runs/assign-testers-in-a-run' },
										{ label: 'Create a Test in a Run', link: '/project/runs/create-a-test-in-a-run' },
										{ label: 'Notes in a Run', link: '/project/runs/notes-in-a-run' },
										{ label: 'Edit a Launched Run', link: '/project/runs/edit-a-launched-run' },
										{ label: 'Pause and Finish a Run', link: '/project/runs/pause-and-finish-a-run' },
										{ label: 'Track Test Time', link: '/project/runs/track-test-time' },
										{ label: 'Test History in a Run', link: '/project/runs/test-history-in-a-run' },
										{ label: 'Customize the Run View', link: '/project/runs/customize-the-run-view' },
									],
								},
								{
									label: 'Manage Runs',
									collapsed: true,
									items: [
										{ label: 'Relaunch a Run', link: '/project/runs/relaunch-a-run' },
										{ label: 'Advanced Relaunch', link: '/project/runs/advanced-relaunch' },
										{ label: 'Find and Pin Runs', link: '/project/runs/find-and-pin-runs' },
										{ label: 'Bulk Actions for Runs', link: '/project/runs/bulk-actions-for-runs' },
										{ label: 'Archive and Unarchive Runs', link: '/project/runs/archive-and-unarchive-runs' },
										{ label: 'Purge Runs and RunGroups', link: '/project/runs/purge-runs-and-rungroups' },
									],
								},
								{
									label: 'RunGroups',
									collapsed: true,
									items: [
										{ label: 'Create and Copy RunGroups', link: '/project/runs/create-and-copy-rungroups' },
										{ label: 'Add Runs to a RunGroup', link: '/project/runs/add-runs-to-a-rungroup' },
										{ label: 'Merge Strategies', link: '/project/runs/merge-strategies' },
									],
								},
								{
									label: 'Reports',
									collapsed: true,
									items: [
										{ label: 'Run Report', link: '/project/runs/run-report' },
										{ label: 'RunGroup Report', link: '/project/runs/rungroup-report' },
										{ label: 'Debug Failed Automated Tests', link: '/project/runs/debug-failed-automated-tests' },
										{ label: 'Download a Run Report', link: '/project/runs/download-a-run-report' },
										{ label: 'Share a Run Report', link: '/project/runs/share-a-run-report' },
										{ label: 'Compare Runs', link: '/project/runs/compare-runs' },
									],
								},
							],
						},
						{
							label: 'Plans',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/project/plans' },
								{
									label: 'Create Plans',
									collapsed: true,
									items: [
										{ label: 'Plan Types', link: '/project/plans/plan-types' },
										{ label: 'Create a Plan', link: '/project/plans/create-a-plan' },
										{ label: 'Select Tests with Collections', link: '/project/plans/select-tests-with-collections' },
									],
								},
								{
									label: 'Run Plans',
									collapsed: true,
									items: [
										{ label: 'View a Plan', link: '/project/plans/view-a-plan' },
										{ label: 'Launch a Run from a Plan', link: '/project/plans/launch-a-run-from-a-plan' },
									],
								},
								{
									label: 'Manage Plans',
									collapsed: true,
									items: [
										{ label: 'Find and Filter Plans', link: '/project/plans/find-and-filter-plans' },
										{ label: 'Manage Plans', link: '/project/plans/manage-plans' },
									],
								},
							],
						},
						{
							label: 'Requirements',
							collapsed: true,
							items: [
								{ label: 'Requirements', link: '/project/requirements' },
								{ label: 'Add Requirements', link: '/project/requirements/add-requirements' },
								{ label: 'Link and Manage Requirements', link: '/project/requirements/link-and-manage-requirements' },
							],
						},
						{
							label: 'Reviews',
							collapsed: true,
							items: [
								{ label: 'Approvals and Reviews', link: '/project/approvals-and-reviews' },
								{ label: 'Review Items in Bulk', link: '/project/review-items-in-bulk' },
							],
						},
						{
							label: 'Steps',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/project/steps-snippets' },
								{ label: 'Add Steps', link: '/project/steps-snippets/steps' },
								{ label: 'Reuse Steps in Tests', link: '/project/steps-snippets/reuse-steps-in-tests' },
								{ label: 'Edit, Merge, and Delete Steps', link: '/project/steps-snippets/edit-merge-and-delete-steps' },
								{ label: 'Snippets', link: '/project/steps-snippets/snippets' },
							],
						},
						{
							label: 'Pulse',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/project/pulse' },
							],
						},
						{
							label: 'Import & Export',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/project/import-export' },
								{
									label: 'Import',
									collapsed: true,
									items: [
										{ label: 'Overview', link: '/project/import-export/import' },
										{ label: 'Import from Source Code', link: '/project/import-export/import/import-tests-from-source-code' },
										{ label: 'Import from Cucumber', link: '/project/import-export/import/import-tests-from-cucumber' },
										{ label: 'Import from CSV/XLSX', link: '/project/import-export/import/import-tests-from-csv-xlsx' },
										{ label: 'Import Tests From TestRail', link: '/project/import-export/import/import-tests-from-testrail' },

                    
										{ label: 'Import Tests From QTest', link: '/project/import-export/import/import-tests-from-qtest' },
										{ label: 'Import Tests From Zephyr', link: '/project/import-export/import/import-tests-from-zephyr' },
										{ label: 'Import Tests From Qase', link: '/project/import-export/import/import-tests-from-qase' },

										{ label: 'Import Tests From Testmo', link: '/project/import-export/import/import-tests-from-testmo' },
										{ label: 'Import Tests From QMetry', link: '/project/import-export/import/import-tests-from-qmetry' },
										{ label: 'Import Tests From Allure TestOps', link: '/project/import-export/import/import-tests-from-allure-testops' },
										{ label: 'Import Tests From TestCaseLabs', link: '/project/import-export/import/import-tests-from-testcaselabs' },
										{ label: 'Import Tests From XRay', link: '/project/import-export/import/import-tests-from-xray' },
                    
										{ label: 'Import JavaScript Tests', link: '/project/import-export/import/import-js'},
										{ label: 'Import Cucumber BDD Tests', link: '/project/import-export/import/import-bdd'},
										{ label: 'Import PHP Tests', link: '/project/import-export/import/import-php'},
										{ label: 'Automated Import', link: '/project/import-export/import/auto-import'},
										{ label: 'Java Check Tests', link: '/project/import-export/import/java-check-tests'},
									],
								},
								{
									label: 'Export tests',
									collapsed: true,
									items: [
										{ label: 'Export to Spreadsheet', link: '/project/import-export/export-tests/export-to-spreadsheet' },
										{ label: 'Download as Markdown Files', link: '/project/import-export/export-tests/download-manual-tests-as-files' },
										{ label: 'Export to Obsidian', link: '/project/import-export/export-tests/export-to-obsidian' },
                    { label: 'Classical Tests Markdown Format', link: '/project/import-export/export-tests/classical-tests-markdown-format' },
									],
								},
							],
						},
						{
							label: 'Defects',
							collapsed: true,
							items: [
								{ label: 'Defects', link: '/project/defects' },
							],
						},
						{
							label: 'Analytics',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/project/analytics' },
							],
						},
						{
							label: 'Comments & Notifications',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/project/comments-notifications' },
								{ label: 'Comments', link: '/project/comments-notifications/comments' },
								{ label: 'Mentions and Notifications', link: '/project/comments-notifications/mentions-and-notifications' },
							],
						},
					],
				},
				{
					label: 'Test Reporting',
					items: [
						{ label: 'Overview', link: '/test-reporting'},
						{ label: 'Testomat.io Reporter', link: '/test-reporting/reporter'},
						{ label: 'JavaScript Frameworks', link: '/test-reporting/frameworks'},
						{ label: 'Java Frameworks', link: '/test-reporting/java-reporter'},						
						{ label: 'PHP Test Frameworks', link: '/test-reporting/php'},
						{ label: 'Python Test Frameworks', link: '/test-reporting/python'},
						{ label: 'Robot Framework', link: '/test-reporting/robot-framework'},
						{ label: 'Other Test Frameworks', link: '/test-reporting/junit'},
						{ label: 'Test Artifacts', link: '/test-reporting/artifacts'},						
						{ label: 'Configuration', link: '/test-reporting/configuration'},
						{ label: 'Advanced Options', link: '/test-reporting/pipes/testomatio' },
						{ label: 'CLI', link: '/test-reporting/cli'},
						{ label: 'Functions', link: '/test-reporting/functions'},
                        { label: 'Reporting API', link: '/test-reporting/api'},						
						{ label: 'Logger', link: '/test-reporting/logger'},
						{
							label: 'Pipes',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/test-reporting/pipes' },
								{ label: 'GitHub', link: '/test-reporting/pipes/github' },
								{ label: 'GitLab', link: '/test-reporting/pipes/gitlab' },
								{ label: 'BitBucket', link: '/test-reporting/pipes/bitbucket' },
								{ label: 'CSV', link: '/test-reporting/pipes/csv' },
								{ label: 'HTML', link: '/test-reporting/pipes/html' },
									],
						},
						{ label: 'Workflows', link: '/test-reporting/workflows'},
							],
				},
				{
					label: "Advanced",
					items: [
						{ label: 'Overview', link: '/advanced' },
						{
							label: 'Browser Extension',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/advanced/browser-extension' },
								{ label: 'Install and Connect', link: '/advanced/browser-extension/install' },
								{ label: 'Run Manual Tests', link: '/advanced/browser-extension/run-tests' },
								{ label: 'Attach Screenshots, Recordings, and Logs', link: '/advanced/browser-extension/attachments' },
								{ label: 'Create Tests', link: '/advanced/browser-extension/create-tests' },
								{ label: 'Settings', link: '/advanced/browser-extension/settings' },
							],
						},
						{
							label: 'Artifacts',
							collapsed: true,
							items: [
								{ label: 'Artifacts', link: '/advanced/test-artifacts' }
							],
						},
						{
							label: 'Tags & Labels',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/advanced/tags-labels' },
								{ label: 'Tags or Labels', link: '/advanced/tags-labels/tags-or-labels' },
								{ label: 'Tags', link: '/advanced/tags-labels/tags' },
								{ label: 'Labels and Custom Fields', link: '/advanced/tags-labels/labels-and-custom-fields' },
							],
						},
						{
							label: 'Bulk Edit',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/advanced/bulk-edit-folder' },
								{ label: 'Bulk Edit Demo', link: '/advanced/bulk-edit-folder/bulk-edit-demos' },
								{ label: 'Bulk Edit on Suite and Test Levels', link: '/advanced/bulk-edit-folder/bulk-edit-on-suite-and-test-level' },
								{ label: 'Using Bulk Edit and YAML Format in Testomat.io', link: '/advanced/bulk-edit-folder/what-is-bulk-edit' }
							],
						},
						{
							label: 'Branches',
							collapsed: true,
							items: [
								{ label: 'Branches', link: '/advanced/branches-folder' }
							],
						},
						{
							label: 'TQL',
							collapsed: true,
							items: [
								{ label: 'TQL', link: '/advanced/tql' }
							],
						},
						{
							label: 'Keyboard Shortcuts',
							collapsed: true,
							items: [
								{ label: 'Keyboard Shortcuts', link: '/advanced/shortcuts' }
							],
						},
						{
							label: 'Living Documentation',
							collapsed: true,
							items: [
								{ label: 'Living Documentation', link: '/advanced/living-doc' }
							],
						},
						{
							label: 'Mermaid Diagrams',
							collapsed: true,
							items: [
								{ label: 'Mermaid Diagrams for Test Design', link: '/advanced/mermaid-diagrams' }
							],
						},

						{
							label: 'Jira Plugin',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/advanced/jira-plugin' },
								{ label: 'Tests in Jira', link: '/advanced/jira-plugin/work-in-jira' },
								{ label: 'Creating Jira Issue', link: '/advanced/jira-plugin/jira-issue' },
								{ label: 'Runs & Reports', link: '/advanced/jira-plugin/runs-and-reports' },
								{ label: 'Branches in Jira', link: '/advanced/jira-plugin/branches' },
							],
						},

						{
							label: 'AI-Powered Features',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/advanced/ai-powered-features' },
								{ label: 'AI for Suites and Folders', link: '/advanced/ai-powered-features/ai-for-suites' },
								{ label: 'AI for Test Descriptions', link: '/advanced/ai-powered-features/ai-for-tests' },
								{ label: 'AI for Runs and Plans', link: '/advanced/ai-powered-features/ai-for-runs' },
								{ label: 'AI for Requirements', link: '/advanced/ai-powered-features/ai-requirements' },
								{ label: 'AI Agents', link: '/advanced/ai-powered-features/ai-agents' },
								{ label: 'AI Insights', link: '/advanced/ai-powered-features/ai-insights' },
								{ label: 'AI Skills', link: '/advanced/ai-powered-features/ai-skills' },
								{ label: 'Voice Mode', link: '/advanced/ai-powered-features/voice-mode' },
							],
						},
						{
							label: 'API Access',
							collapsed: true,
							items: [
								{ label: 'API Access', link: '/advanced/api-access' }
							],
						},
						{
							label: 'Milestones',
							collapsed: true,
							items: [
								{ label: 'Milestones', link: '/advanced/milestones' }
							],
						},
						{
							label: 'Global Analytics',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/advanced/global-analytics' },
								{ label: 'Analytics Board', link: '/advanced/global-analytics/analytics-board' },
								{ label: 'Analytics Dashboards (Widgets)', link: '/advanced/global-analytics/analytics-dashboards' }
							],
						},
					]
				},
				{
					label: 'Integrations',
					items: [
						{ label: 'Overview', link: '/integrations' },
						{
							label: 'Issues Management',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/integrations/issues-management' },
								{ label: 'Jira', link: '/integrations/issues-management/jira' },
								{ label: 'GitHub Issues', link: '/integrations/issues-management/github' },
								{ label: 'Azure DevOps', link: '/integrations/issues-management/azure' },
								{ label: 'Linear', link: '/integrations/issues-management/linear' },
								{ label: 'ClickUp', link: '/integrations/issues-management/clickup' },
								{ label: 'YouTrack', link: '/integrations/issues-management/youtrack' },
								{ label: 'GitLab', link: '/integrations/issues-management/gitlab' },
								{ label: 'Shortcut', link: '/integrations/issues-management/shortcut' },
								{ label: 'Plane', link: '/integrations/issues-management/plane' },
								{ label: 'Confluence', link: '/integrations/issues-management/confluence'},
							],
						},
						{
							label: 'Continuous Integration',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/integrations/continuous-integration' },
								{ label: 'Atlassian Bamboo', link: '/integrations/continuous-integration/bamboo' },
								{ label: 'BitBucket Pipelines', link: '/integrations/continuous-integration/bitbucket' },
								{ label: 'Teamcity', link: '/integrations/continuous-integration/teamcity' },
								{ label: 'GitHub Actions', link: '/integrations/continuous-integration/github' },
								{ label: 'GitLab CI', link: '/integrations/continuous-integration/gitlab' },
								{ label: 'Jenkins', link: '/integrations/continuous-integration/jenkins' },
								{ label: 'Circle CI', link: '/integrations/continuous-integration/circle' },
								{ label: 'Azure Pipelines', link: '/integrations/continuous-integration/azure' },
							],
						},
						{
							label: 'Report Notifications',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/integrations/report-notifications' },
								{ label: 'Notification Rules', link: '/integrations/report-notifications/rules' },
								{ label: 'Email', link: '/integrations/report-notifications/email' },
								{ label: 'Slack', link: '/integrations/report-notifications/slack' },
								{ label: 'Microsoft Teams', link: '/integrations/report-notifications/ms-teams' },
								{ label: 'Telegram', link: '/integrations/report-notifications/telegram' },
								{ label: 'Jira', link: '/integrations/report-notifications/jira' },
								{label: 'Azure DevOps', link: '/integrations/report-notifications/azure-devops'},
								{ label: 'Webhook', link: '/integrations/report-notifications/webhook' },
							],
						},
						{
							label: 'Single Sign On',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/integrations/single-sign-on' },
								{ label: 'Okta', link: '/integrations/single-sign-on/okta' },
								{ label: 'Google Workspace', link: '/integrations/single-sign-on/google' },
								{ label: 'Microsoft Entra ID (formerly Azure AD)', link: '/integrations/single-sign-on/azure' },
								{ label: 'Custom SAML', link: '/integrations/single-sign-on/saml' },
							],
						},
						{
							label: 'SCIM provisioning',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/integrations/scim-provisioning' },
								{ label: 'Configure SCIM with Okta', link: '/integrations/scim-provisioning/okta' },
							],
						},
					]
				},
				{
					label: 'Management',
					items: [
						{ label: 'Overview', link: '/management' },
						{
							label: 'Company',
							collapsed: true,
							items: [
							{ label: 'Overview', link: '/management/company' },
							{
        					label: 'Users and Permissions',
        					collapsed: true,
        					items: [
          						{ label: 'Overview', link: '/management/company/users-and-permissions' },
          						{ label: 'Teams', link: '/management/company/users-and-permissions/teams' },
          						{ label: 'Read-Only User Role', link: '/management/company/users-and-permissions/read-only-user' },
          						{ label: 'Accountant User Role', link: '/management/company/users-and-permissions/accountant' },
								],
							},
							{ label: 'Administration', link: '/management/company/administration' },
							{ label: 'Clone Project Settings', link: '/management/company/clone-project-settings' },
							{ label: 'Audit Log', link: '/management/company/audit-log' },
							{ label: 'IP Restrictions', link: '/management/company/ip-restrictions' },
							{ label: 'Trials', link: '/management/company/trials' },
							{ label: 'Subscriptions', link: '/management/company/subscriptions' },
							{ label: 'Usage-Based Billing', link: '/management/company/usage-based-billing' },
							{ label: 'Plan Features Comparison', link: '/management/company/plan-features-comparison' },
						],
					},
						{
							label: 'Project',
							collapsed: true,
							items: [
								{ label: 'Overview', link: '/management/project' },
								{ label: 'Settings', link: '/management/project/settings' },
								{ label: 'Templates', link: '/management/project/templates' },
							],
						},
					]
				},
				{
					label: 'Legal',
					items: [
						{ label: 'Overview', link: '/legal' },
						{
							label: 'Compliance',
							collapsed: true,
							items: [
								{ label: 'Compliance Overview', link: '/legal/compliance' },
								{ label: 'GDPR', link: '/legal/compliance/gdpr' },
								{ label: 'Privacy Policy', link: '/legal/compliance/privacy' },
								{ label: 'Terms of Service', link: '/legal/compliance/terms' },
							]
						},
						{
							label: 'Security',
							collapsed: true,
							items: [
								{ label: 'Security Overview', link: '/legal/security' },
								{ label: 'JIRA Plugin Security', link: '/legal/security/jira' },
								{ label: 'Subprocessors', link: '/legal/security/subprocessors' },
							]
						},
					]
				},
				{
					label: 'Support',
					collapsed: false,
					items: [
						{ label: 'Contact Us', link: '/support'},
						{ label: 'Knowledge Base', link: 'https://knowledge.testomat.io', attrs: { target: '_blank' } },
					],
				},
			]),
		}),
		llmsTxt({ sidebar: docsSidebar, site }),
	],
	markdown: {
		rehypePlugins: [
			[rehypeAstroRelativeMarkdownLinks, options],
		],
	},
	redirects: redirects,
});
