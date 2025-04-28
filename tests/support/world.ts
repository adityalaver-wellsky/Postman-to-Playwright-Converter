import { World, setWorldConstructor, IWorldOptions } from '@cucumber/cucumber';
import { APIRequestContext, APIResponse, request } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Define our custom World class
export class CustomWorld extends World {
	apiContext?: APIRequestContext;
	response?: APIResponse;
	requestBody?: any;
	requestHeaders?: Record<string, string>;
	requestParams?: Record<string, string>;
	authToken?: string;
	baseUrl: string;

	constructor(options: IWorldOptions) {
		super(options);
		this.baseUrl = process.env.API_BASE_URL || 'https://api.example.com';
		this.requestHeaders = {};
		this.requestParams = {};
	}

	async init() {
		// Initialize the API context
		this.apiContext = await request.newContext({
			baseURL: this.baseUrl,
			extraHTTPHeaders: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		});
	}

	async dispose() {
		// Clean up resources
		if (this.apiContext) {
			await this.apiContext.dispose();
		}
	}

	setRequestBody(body: any) {
		this.requestBody = body;
	}

	setRequestHeader(name: string, value: string) {
		if (!this.requestHeaders) {
			this.requestHeaders = {};
		}
		this.requestHeaders[name] = value;
	}

	setRequestParam(name: string, value: string) {
		if (!this.requestParams) {
			this.requestParams = {};
		}
		this.requestParams[name] = value;
	}

	getRequestUrl(endpoint: string): string {
		let url = endpoint;

		// Add query parameters if they exist
		if (this.requestParams && Object.keys(this.requestParams).length > 0) {
			const params = new URLSearchParams();
			for (const [key, value] of Object.entries(this.requestParams)) {
				params.append(key, value);
			}
			url += `?${params.toString()}`;
		}

		return url;
	}
}

// Tell Cucumber to use our custom world
setWorldConstructor(CustomWorld);
