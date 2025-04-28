// Type definitions for Postman Collection Format
export interface PostmanCollection {
	info: PostmanInfo;
	item: PostmanItem[];
	variable?: PostmanVariable[];
}

export interface PostmanInfo {
	_postman_id: string;
	name: string;
	description?: string;
	schema: string;
}

export interface PostmanVariable {
	key: string;
	value: string;
	type: string;
	description?: string;
}

export interface PostmanItem {
	name: string;
	request: PostmanRequest;
	response?: PostmanResponse[];
	item?: PostmanItem[]; // For folders/groups
	description?: string;
}

export interface PostmanRequest {
	method: string;
	header?: PostmanHeader[];
	body?: PostmanBody;
	url: PostmanUrl;
	description?: string;
}

export interface PostmanHeader {
	key: string;
	value: string;
	disabled?: boolean;
	description?: string;
}

export interface PostmanBody {
	mode: string; // raw, formdata, urlencoded, etc.
	raw?: string;
	formdata?: PostmanFormParam[];
	urlencoded?: PostmanUrlEncodedParam[];
}

export interface PostmanFormParam {
	key: string;
	value: string;
	type: string; // text, file
	disabled?: boolean;
	description?: string;
}

export interface PostmanUrlEncodedParam {
	key: string;
	value: string;
	disabled?: boolean;
	description?: string;
}

export interface PostmanUrl {
	raw: string;
	protocol?: string;
	host?: string[];
	path?: string[];
	query?: PostmanQueryParam[];
	variable?: PostmanPathVariable[];
}

export interface PostmanQueryParam {
	key: string;
	value: string;
	disabled?: boolean;
	description?: string;
}

export interface PostmanPathVariable {
	key: string;
	value: string;
	description?: string;
}

export interface PostmanResponse {
	name: string;
	originalRequest: PostmanRequest;
	status: string;
	code: number;
	_postman_previewlanguage?: string;
	header?: PostmanHeader[];
	body?: string;
}

// Gherkin Feature Format
export interface GherkinFeature {
	name: string;
	description: string;
	background?: GherkinBackground;
	scenarios: GherkinScenario[];
}

export interface GherkinBackground {
	steps: string[];
}

export interface GherkinScenario {
	name: string;
	steps: string[];
	examples?: GherkinExample;
}

export interface GherkinExample {
	headers: string[];
	rows: string[][];
}
