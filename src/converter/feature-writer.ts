import * as fs from 'fs';
import * as path from 'path';
import { GherkinFeature, GherkinScenario } from './types';
import { generateStepDefinitionCode } from './openai-util';

// List of step patterns covered by common-steps (regexes for matching)
const COMMON_STEP_PATTERNS = [
	/^I prepare the API request$/,
	/^I set request header \{string\} to \{string\}$/,
	/^I set query parameter \{string\} to \{string\}$/,
	/^I set request body to:$/,
	/^I send a GET request to \{string\}$/,
	/^I send a POST request to \{string\}$/,
	/^I send a PUT request to \{string\}$/,
	/^I send a DELETE request to \{string\}$/,
	/^the response status should be \{int\}$/,
	/^the response should contain \{string\}$/,
	/^the response body should contain field \{string\}$/,
	/^the response field \{string\} should equal \{string\}$/,
	/^I store the value of response field \{string\} as \{string\}$/,
];

function isCommonStep(step: string): boolean {
	// Remove Gherkin keyword and parameters for matching
	const cleaned = step
		.replace(/^(Given|When|Then|And|But) /, '')
		.replace(/"[^"]*"/g, '{string}')
		.replace(/\d+/g, '{int}')
		.trim();
	return COMMON_STEP_PATTERNS.some((pattern) => pattern.test(cleaned));
}

export class FeatureWriter {
	/**
	 * Write a Gherkin feature to a file
	 */
	public static writeFeature(
		feature: GherkinFeature,
		outputDir: string
	): string {
		// Create a filename from the feature name
		const filename = this.sanitizeFilename(feature.name) + '.feature';
		const outputPath = path.join(outputDir, filename);

		// Ensure the directory exists
		fs.mkdirSync(outputDir, { recursive: true });

		// Write the feature file
		const featureContent = this.formatFeature(feature);
		fs.writeFileSync(outputPath, featureContent);

		return outputPath;
	}

	/**
	 * Write a step definition file for a feature
	 */
	public static async writeStepDefinitions(
		feature: GherkinFeature,
		outputDir: string
	): Promise<string> {
		const filename = this.sanitizeFilename(feature.name) + '.steps.ts';
		const outputPath = path.join(outputDir, filename);
		fs.mkdirSync(outputDir, { recursive: true });

		// Collect all unique steps
		const allSteps = new Set<string>();
		for (const scenario of feature.scenarios) {
			for (const step of scenario.steps) {
				// Remove Gherkin keyword for uniqueness
				const cleaned = step.replace(/^(Given|When|Then|And|But) /, '').trim();
				allSteps.add(cleaned);
			}
		}

		// Generate code for each step
		let code = `import { Given, When, Then } from '@cucumber/cucumber';\nimport { expect } from '@playwright/test';\nimport { CustomWorld } from '../support/world';\n\n`;
		for (const step of allSteps) {
			if (isCommonStep(step)) {
				// Reference to common-steps
				code += `// Step covered by common-steps: ${step}\n`;
			} else {
				// Use OpenAI to generate code
				const generated = await generateStepDefinitionCode(step, feature.name);
				code += `// AI-generated for: ${step}\n${generated}\n\n`;
			}
		}
		fs.writeFileSync(outputPath, code);
		return outputPath;
	}

	/**
	 * Format a Gherkin feature as a string
	 */
	private static formatFeature(feature: GherkinFeature): string {
		const lines: string[] = [];

		// Feature header
		lines.push(`Feature: ${feature.name}`);

		// Feature description (indented)
		const description = feature.description
			.split('\n')
			.map((line) => `  ${line}`)
			.join('\n');
		lines.push(description);
		lines.push('');

		// Background section if exists
		if (feature.background && feature.background.steps.length > 0) {
			lines.push('  Background:');
			feature.background.steps.forEach((step) => {
				lines.push(`    ${step}`);
			});
			lines.push('');
		}

		// All scenarios
		feature.scenarios.forEach((scenario) => {
			lines.push(this.formatScenario(scenario));
			lines.push('');
		});

		return lines.join('\n');
	}

	/**
	 * Format a Gherkin scenario as a string
	 */
	private static formatScenario(scenario: GherkinScenario): string {
		const lines: string[] = [];

		// Scenario header
		lines.push(`  Scenario: ${scenario.name}`);

		// Scenario steps (indented)
		scenario.steps.forEach((step) => {
			if (step === '"""') {
				lines.push(`      ${step}`);
			} else {
				lines.push(`    ${step}`);
			}
		});

		// Add examples if they exist
		if (scenario.examples) {
			lines.push('');
			lines.push('    Examples:');

			// Format table headers
			const headers = `      | ${scenario.examples.headers.join(' | ')} |`;
			lines.push(headers);

			// Format table rows
			scenario.examples.rows.forEach((row) => {
				const formattedRow = `      | ${row.join(' | ')} |`;
				lines.push(formattedRow);
			});
		}

		return lines.join('\n');
	}

	/**
	 * Convert a string to a valid filename
	 */
	private static sanitizeFilename(name: string): string {
		return name
			.toLowerCase()
			.replace(/\s+/g, '-') // Replace spaces with hyphens
			.replace(/[^a-z0-9-]/g, '') // Remove invalid chars
			.replace(/-+/g, '-') // Remove duplicate hyphens
			.replace(/^-|-$/g, ''); // Remove leading/trailing hyphens
	}
}
