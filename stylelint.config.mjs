export default {
	extends: ['@jlbelanger/ci/stylelint'],
	rules: {
		'at-rule-no-unknown': [true, { ignoreAtRules: ['define-mixin', 'mixin'] }],
	},
};
