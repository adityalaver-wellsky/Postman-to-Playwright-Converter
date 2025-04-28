import * as fs from 'fs';
import * as path from 'path';
import { PostmanCollection, PostmanItem } from './types';
import { FeatureBuilder } from './feature-builder';
import { FeatureWriter } from './feature-writer';

/**
 * Convert a Postman collection file to Cucumber feature files and step definitions
 */
export async function convertPostmanCollection(
	collectionPath: string,
	outputDir: string = 'tests/features',
	stepsDir: string = 'tests/step-definitions'
): Promise<{ features: string[]; steps: string[] }> {
	console.log(`Converting Postman collection: ${collectionPath}`);

	// Read and parse the Postman collection file
	const collectionContent = fs.readFileSync(collectionPath, 'utf8');
	const collection: PostmanCollection = JSON.parse(collectionContent);

	// Process each item in the collection
	const featureFiles: string[] = [];
	const stepFiles: string[] = [];

	// Handle top-level items or folders
	for (const item of collection.item) {
		// If the item has sub-items, treat it as a folder
		if (item.item && item.item.length > 0) {
			const feature = FeatureBuilder.buildFeatureFromFolder(item);
			const featureFile = FeatureWriter.writeFeature(feature, outputDir);
			const stepFile = await FeatureWriter.writeStepDefinitions(
				feature,
				stepsDir
			);
			featureFiles.push(featureFile);
			stepFiles.push(stepFile);
			console.log(`Created feature file: ${featureFile}`);
			console.log(`Created step definition file: ${stepFile}`);
		} else {
			// For top-level endpoints, group them into a common feature
			const singleItem: PostmanItem = {
				name: 'Common',
				request: item.request,
				response: item.response,
				item: [item],
			};

			const feature = FeatureBuilder.buildFeatureFromFolder(singleItem);
			const featureFile = FeatureWriter.writeFeature(feature, outputDir);
			const stepFile = await FeatureWriter.writeStepDefinitions(
				feature,
				stepsDir
			);
			featureFiles.push(featureFile);
			stepFiles.push(stepFile);
			console.log(`Created feature file: ${featureFile}`);
			console.log(`Created step definition file: ${stepFile}`);
		}
	}

	console.log(
		`Conversion complete! Generated ${featureFiles.length} feature files and ${stepFiles.length} step definition files.`
	);
	return { features: featureFiles, steps: stepFiles };
}

// If this script is run directly
if (require.main === module) {
	const args = process.argv.slice(2);

	if (args.length < 1) {
		console.error(
			'Usage: ts-node src/converter/index.ts <postman-collection-file> [output-dir] [steps-dir]'
		);
		process.exit(1);
	}

	const collectionPath = args[0];
	const outputDir = args[1] || 'tests/features';
	const stepsDir = args[2] || 'tests/step-definitions';

	convertPostmanCollection(collectionPath, outputDir, stepsDir).catch(
		(error) => {
			console.error('Error converting collection:', error);
			process.exit(1);
		}
	);
}
