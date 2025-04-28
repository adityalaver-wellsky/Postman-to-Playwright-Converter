import { BeforeAll, Before, After, AfterAll } from '@cucumber/cucumber';
import { CustomWorld } from './world';

// Run once before all tests
BeforeAll(async function () {
	console.log('Starting API test suite...');
});

// Run before each scenario
Before(async function (this: CustomWorld) {
	await this.init();
	// Reset request data for new scenario
	this.requestBody = undefined;
	this.requestParams = {};
	this.requestHeaders = {
		Accept: 'application/json',
		'Content-Type': 'application/json',
	};

	// Add API key from env if available
	if (process.env.API_KEY) {
		this.setRequestHeader('Authorization', `Bearer ${process.env.API_KEY}`);
	}
});

// Run after each scenario
After(async function (this: CustomWorld) {
	await this.dispose();
});

// Run once after all tests
AfterAll(async function () {
	console.log('API test suite completed!');
});
