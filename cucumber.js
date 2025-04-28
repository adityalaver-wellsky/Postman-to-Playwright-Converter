module.exports = {
	default: {
		paths: ['tests/features/**/*.feature'],
		require: ['tests/step-definitions/**/*.ts', 'tests/support/**/*.ts'],
		requireModule: ['ts-node/register'],
		format: ['summary', 'progress-bar', 'html:cucumber-report.html'],
		formatOptions: { snippetInterface: 'async-await' },
		publishQuiet: true,
	},
};
