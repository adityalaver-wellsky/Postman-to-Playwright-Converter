import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

// Request preparation steps
Given('I prepare the API request', function (this: CustomWorld) {
	// Reset for new request
	this.requestBody = undefined;
	this.requestParams = {};
});

Given(
	'I set request header {string} to {string}',
	function (this: CustomWorld, headerName: string, headerValue: string) {
		this.setRequestHeader(headerName, headerValue);
	}
);

Given(
	'I set query parameter {string} to {string}',
	function (this: CustomWorld, paramName: string, paramValue: string) {
		this.setRequestParam(paramName, paramValue);
	}
);

Given(
	'I set request body to:',
	function (this: CustomWorld, docString: string) {
		try {
			const body = JSON.parse(docString);
			this.setRequestBody(body);
		} catch (e) {
			throw new Error(
				`Invalid JSON in request body: ${
					e instanceof Error ? e.message : String(e)
				}`
			);
		}
	}
);

// Request execution steps
When(
	'I send a GET request to {string}',
	async function (this: CustomWorld, endpoint: string) {
		if (!this.apiContext) throw new Error('API context not initialized');

		const url = this.getRequestUrl(endpoint);
		this.response = await this.apiContext.get(url, {
			headers: this.requestHeaders,
		});
	}
);

When(
	'I send a POST request to {string}',
	async function (this: CustomWorld, endpoint: string) {
		if (!this.apiContext) throw new Error('API context not initialized');

		const url = this.getRequestUrl(endpoint);
		this.response = await this.apiContext.post(url, {
			headers: this.requestHeaders,
			data: this.requestBody,
		});
	}
);

When(
	'I send a PUT request to {string}',
	async function (this: CustomWorld, endpoint: string) {
		if (!this.apiContext) throw new Error('API context not initialized');

		const url = this.getRequestUrl(endpoint);
		this.response = await this.apiContext.put(url, {
			headers: this.requestHeaders,
			data: this.requestBody,
		});
	}
);

When(
	'I send a DELETE request to {string}',
	async function (this: CustomWorld, endpoint: string) {
		if (!this.apiContext) throw new Error('API context not initialized');

		const url = this.getRequestUrl(endpoint);
		this.response = await this.apiContext.delete(url, {
			headers: this.requestHeaders,
		});
	}
);

// Response validation steps
Then(
	'the response status should be {int}',
	async function (this: CustomWorld, expectedStatus: number) {
		if (!this.response) throw new Error('No response received');

		expect(this.response.status()).toBe(expectedStatus);
	}
);

Then(
	'the response should contain {string}',
	async function (this: CustomWorld, expectedText: string) {
		if (!this.response) throw new Error('No response received');

		const responseText = await this.response.text();
		expect(responseText).toContain(expectedText);
	}
);

Then(
	'the response body should contain field {string}',
	async function (this: CustomWorld, fieldPath: string) {
		if (!this.response) throw new Error('No response received');

		const responseBody = await this.response.json();

		// Handle nested fields with dot notation (e.g., "user.name")
		const fields = fieldPath.split('.');
		let value: any = responseBody;

		for (const field of fields) {
			value = value[field];
			expect(value).toBeDefined();
		}
	}
);

Then(
	'the response field {string} should equal {string}',
	async function (this: CustomWorld, fieldPath: string, expectedValue: string) {
		if (!this.response) throw new Error('No response received');

		const responseBody = await this.response.json();

		// Handle nested fields with dot notation
		const fields = fieldPath.split('.');
		let value: any = responseBody;

		for (const field of fields) {
			value = value[field];
		}

		expect(String(value)).toBe(expectedValue);
	}
);

Then(
	'I store the value of response field {string} as {string}',
	async function (this: CustomWorld, fieldPath: string, variableName: string) {
		if (!this.response) throw new Error('No response received');

		const responseBody = await this.response.json();

		// Handle nested fields with dot notation
		const fields = fieldPath.split('.');
		let value: any = responseBody;

		for (const field of fields) {
			value = value[field];
		}

		// Store in context for later use (e.g., auth token)
		if (variableName === 'authToken') {
			this.authToken = value;
			this.setRequestHeader('Authorization', `Bearer ${value}`);
		} else {
			// For future expansion, can store other variables
			(this as any)[variableName] = value;
		}
	}
);
