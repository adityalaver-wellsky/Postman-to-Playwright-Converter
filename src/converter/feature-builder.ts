import {
	GherkinFeature,
	GherkinScenario,
	PostmanItem,
	PostmanRequest,
	PostmanResponse,
} from './types';

export class FeatureBuilder {
	/**
	 * Convert a Postman folder (collection of items) to a Gherkin feature
	 */
	public static buildFeatureFromFolder(folder: PostmanItem): GherkinFeature {
		const feature: GherkinFeature = {
			name: `${folder.name} API Endpoints`,
			description:
				folder.description || `Tests for ${folder.name} API endpoints`,
			background: {
				steps: ['Given I prepare the API request'],
			},
			scenarios: [],
		};

		// Process each item (endpoint) in the folder
		if (folder.item && folder.item.length > 0) {
			folder.item.forEach((item) => {
				if (item.request) {
					const scenario = this.buildScenarioFromItem(item);
					feature.scenarios.push(scenario);
				}
			});
		}

		return feature;
	}

	/**
	 * Convert a Postman item (endpoint) to a Gherkin scenario
	 */
	private static buildScenarioFromItem(item: PostmanItem): GherkinScenario {
		const { request } = item;
		const steps: string[] = [];

		// Add request headers
		if (request.header && request.header.length > 0) {
			request.header
				.filter((header) => !header.disabled)
				.forEach((header) => {
					steps.push(
						`Given I set request header "${header.key}" to "${header.value}"`
					);
				});
		}

		// Add query parameters
		if (request.url.query && request.url.query.length > 0) {
			request.url.query
				.filter((param) => !param.disabled)
				.forEach((param) => {
					steps.push(
						`Given I set query parameter "${param.key}" to "${param.value}"`
					);
				});
		}

		// Add request body if it exists
		if (request.body && request.body.mode === 'raw' && request.body.raw) {
			steps.push('Given I set request body to:');
			steps.push('"""');
			steps.push(request.body.raw);
			steps.push('"""');
		}

		// Add the request step
		const method = request.method.toUpperCase();
		const path = this.getPathFromUrl(request.url.raw);
		steps.push(`When I send a ${method} request to "${path}"`);

		// Add response validation steps based on examples if available
		if (item.response && item.response.length > 0) {
			const exampleResponse = item.response[0]; // Use first example
			steps.push(`Then the response status should be ${exampleResponse.code}`);

			// Try to parse JSON body to add field validations
			if (exampleResponse.body) {
				try {
					const responseBody = JSON.parse(exampleResponse.body);
					this.addResponseValidationSteps(responseBody, steps);
				} catch (e) {
					// If not valid JSON, just add a text contains check
					if (exampleResponse.body.trim()) {
						const previewText = exampleResponse.body
							.substring(0, 20)
							.replace(/"/g, '\\"');
						steps.push(`And the response should contain "${previewText}"`);
					}
				}
			}
		} else {
			// Default validation if no examples
			steps.push('Then the response status should be 200');
		}

		return {
			name: item.name,
			steps,
		};
	}

	/**
	 * Recursively add steps to validate fields in the response body
	 */
	private static addResponseValidationSteps(
		body: any,
		steps: string[],
		parentPath: string = ''
	): void {
		if (typeof body !== 'object' || body === null) {
			return;
		}

		Object.keys(body).forEach((key) => {
			const value = body[key];
			const currentPath = parentPath ? `${parentPath}.${key}` : key;

			// Add a step to check that the field exists
			steps.push(`And the response body should contain field "${currentPath}"`);

			// For simple values, add a step to validate the exact value
			if (
				typeof value === 'string' ||
				typeof value === 'number' ||
				typeof value === 'boolean'
			) {
				steps.push(
					`And the response field "${currentPath}" should equal "${value}"`
				);
			}
			// For objects, recurse into their properties
			else if (
				typeof value === 'object' &&
				value !== null &&
				!Array.isArray(value)
			) {
				this.addResponseValidationSteps(value, steps, currentPath);
			}
			// Don't go into arrays deeply for now
		});
	}

	/**
	 * Extract the path part from a full URL
	 */
	private static getPathFromUrl(url: string): string {
		try {
			const parsedUrl = new URL(url);
			return parsedUrl.pathname;
		} catch (e) {
			// If URL parsing fails, just return the original string
			// This handles relative URLs like "/api/users"
			return url;
		}
	}
}
