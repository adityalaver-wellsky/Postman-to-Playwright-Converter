interface OpenAIResponse {
	choices?: { message?: { content?: string } }[];
}

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export async function generateStepDefinitionCode(
	step: string,
	featureName: string
): Promise<string> {
	const fetch = (await import('node-fetch')).default;
	const prompt = `Write a Cucumber step definition in TypeScript using Playwright's APIRequestContext for the following Gherkin step (from the feature: ${featureName}). Only return the code for the step definition, nothing else.\n\nStep: ${step}`;

	const response = await fetch(OPENAI_API_URL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${OPENAI_API_KEY}`,
		},
		body: JSON.stringify({
			model: 'gpt-4o',
			messages: [
				{
					role: 'system',
					content:
						'You are a helpful assistant that writes Playwright+Cucumber step definitions in TypeScript.',
				},
				{ role: 'user', content: prompt },
			],
			max_tokens: 300,
			temperature: 0.2,
		}),
	});

	if (!response.ok) {
		throw new Error(
			`OpenAI API error: ${response.status} ${response.statusText}`
		);
	}

	const data = (await response.json()) as OpenAIResponse;
	const code = data.choices?.[0]?.message?.content || '';
	return code.trim();
}
